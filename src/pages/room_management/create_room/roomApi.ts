import type { CreateRoomData, RoomType } from "../create_room/types";

export class RoomAPI {
  private static async request<T extends object>(
    endpoint: string,
    options: RequestInit = {},
    includeToken: boolean = true,
    isFormData: boolean = false
  ): Promise<T> {
    let token = includeToken ? localStorage.getItem("accessToken") : null;
    if (includeToken && !token) {
      throw new Error("Authentication token not found. Please login again.");
    }

    const headers: Record<string, string> = {
      Accept: "application/json",
    };
    if (includeToken && token) {
      headers["Authorization"] = `Bearer ${token}`;
    }
    if (!isFormData) {
      headers["Content-Type"] = "application/json";
    }

    try {
      const response = await fetch(`${endpoint}`, {
        ...options,
        headers,
      });

      const responseText = await response.text();
      console.log(`Raw response for ${endpoint}:`, {
        status: response.status,
        statusText: response.statusText,
        body: responseText || "(Empty)",
      });

      if (!response.ok) {
        if (response.status === 401 && includeToken) {
          try {
            token = await this.refreshToken();
            headers["Authorization"] = `Bearer ${token}`;
            const retryResponse = await fetch(`${endpoint}`, {
              ...options,
              headers,
            });
            const retryText = await retryResponse.text();
            if (!retryResponse.ok) {
              throw new Error(
                `API Error: ${retryResponse.status} - ${
                  retryText || "Unknown error"
                }`
              );
            }
            return retryText ? JSON.parse(retryText) : ({} as T);
          } catch (error) {
            localStorage.removeItem("accessToken");
            localStorage.removeItem("refreshToken");
            throw new Error("Session expired. Please login again.");
          }
        } else {
          throw new Error(
            `API Error: ${response.status} - ${responseText || "Unknown error"}`
          );
        }
      }

      return responseText ? JSON.parse(responseText) : ({} as T);
    } catch (error) {
      console.error(`Request to ${endpoint} failed:`, error);
      throw error;
    }
  }

  private static async refreshToken(): Promise<string> {
    const refreshToken = localStorage.getItem("refreshToken");
    if (!refreshToken) {
      throw new Error("No refresh token available.");
    }

    const response = await fetch(`/api/Auth/refresh-token`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ refreshToken }),
    });

    if (!response.ok) {
      throw new Error("Token refresh failed.");
    }

    const data = await response.json();
    localStorage.setItem("accessToken", data.accessToken);
    if (data.refreshToken) {
      localStorage.setItem("refreshToken", data.refreshToken);
    }
    return data.accessToken;
  }

  static async createRoom(data: CreateRoomData): Promise<void> {
    const token = localStorage.getItem("accessToken");
    if (!token) {
      throw new Error("Authentication token not found. Please login again.");
    }

    const formData = new FormData();
    formData.append("RoomTypeId", data.RoomTypeId);
    formData.append("Title", data.Title);
    formData.append("Description", data.Description);
    formData.append("Price", data.Price.toString());
    formData.append("Area", data.Area.toString());
    formData.append("Address", data.Address);
    formData.append("WardId", data.WardId);
    if (data.Latitude !== null && data.Latitude !== undefined) {
      formData.append("Latitude", data.Latitude.toString());
    }
    if (data.Longitude !== null && data.Longitude !== undefined) {
      formData.append("Longitude", data.Longitude.toString());
    }

    data.AmenityNames.forEach((name, index) => {
      formData.append(`AmenityNames[${index}]`, name);
      formData.append(
        `AmenityDescriptions[${index}]`,
        data.AmenityDescriptions[index] || ""
      );
    });
    if (!Array.isArray(data.Files) || data.Files.length === 0) {
      throw new Error("Vui lòng thêm ít nhất một ảnh.");
    }

    if (
      !Array.isArray(data.Images) ||
      data.Images.length !== data.Files.length
    ) {
      console.error("Files and Images arrays do not match:", {
        FileNames: data.Files.map((f) => f.name),
        FileCount: data.Files.length,
        Images: data.Images,
        ImageCount: data.Images.length,
      });
      throw new Error("Số lượng tệp và metadata ảnh không khớp.");
    }

    // Gửi Files và Images
    data.Files.forEach((file, idx) => {
      if (!(file instanceof File)) {
        throw new Error(`Tệp ảnh tại vị trí ${idx} không hợp lệ.`);
      }
      formData.append("Files", file);
      formData.append(`Images`, data.Images[idx].toString()); // Append as 'Images' array
    });

    // Log FormData
    const formDataEntries: { [key: string]: any[] } = {};
    for (const [key, value] of formData.entries()) {
      if (!formDataEntries[key]) {
        formDataEntries[key] = [];
      }
      formDataEntries[key].push(
        value instanceof File ? { name: value.name } : value
      );
    }
    console.log("FormData Payload:", formDataEntries);

    try {
      await this.request(
        "/api/Room",
        {
          method: "POST",
          body: formData,
        },
        true,
        true
      );
    } catch (error) {
      console.error("Create room failed:", error);
      throw error;
    }
  }

  static async generateRoomContent(data: {
    title: string;
    price: number;
    area: number;
    roomType: string;
    maxOccupants: number;
    furnishings: string[];
    serviceCosts: string;
    address: string;
    additionalDescription: string;
    contactPhone: string;
    contactName: string;
  }): Promise<{ content: string }> {
    try {
      return await this.request("/api/AI/generate-room-content", {
        method: "POST",
        body: JSON.stringify(data),
      });
    } catch (error) {
      console.error("Generate content error:", error);
      throw error;
    }
  }

  static async getRoomTypes(): Promise<RoomType[]> {
    try {
      const response = await this.request<{ data: RoomType[] } | RoomType[]>(
        "/api/Room/types"
      );
      return Array.isArray(response) ? response : response?.data || [];
    } catch (error) {
      console.error("Error getting room types:", error);
      return [];
    }
  }
}
