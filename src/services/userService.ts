import { format } from "date-fns";
import instance from "../components/interceptor/axiosInstance";
import type { UpdateUserPayload, UserProfile } from "../types/UserInfo";

export const UserService = {
  getCurrentUser: async (): Promise<UserProfile> => {
    const response = await instance.get("/User/current");
    return response.data.data;
  },

  updateUser: async (payload: UpdateUserPayload): Promise<UserProfile> => {
    const formData = new FormData();

    formData.append("FullName", payload.fullName ?? "");
    formData.append("Phone", payload.phone ?? "");
    formData.append(
      "Dob",
      payload.dob ? format(new Date(payload.dob), "yyyy/MM/dd") : ""
    );
    formData.append("WardId", payload.wardId ?? "");
    formData.append("Mst", payload.mst ?? "");

    if (payload.avatar) {
      formData.append("Avatar", payload.avatar);
    }

    const response = await instance.put("/User/update", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data.data;
  },
  getUserByUsername: async (username: string): Promise<UserProfile> => {
    const response = await instance.get(
      `/User/by-username/${encodeURIComponent(username)}`
    );
    return response.data.data;
  },
};
