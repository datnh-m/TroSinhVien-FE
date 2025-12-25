
import type React from "react";
import { useState, useEffect } from "react";
import {
  Home,
  Users,
  Wrench,
  Loader2,
  AlertCircle,
  MoreVertical,
  Trash2,
  Eye,
  MapPin,
  X,
  Plus,
} from "lucide-react";

import type { Room, SearchParams, RoomType, SearchResponse } from "./create_room/types";

// API Service
class RoomAPI {
  private static async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const token = localStorage.getItem("accessToken");
    console.log("Token from localStorage:", token ? "Token exists" : "No token found");
    console.log("Making request to:", `${endpoint}`);

    if (!token) {
      throw new Error("Authentication token not found. Please login again.");
    }

    const headers: Record<string, string> = {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
    };

    if (!(options.body instanceof FormData)) {
      headers["Content-Type"] = "application/json";
    }

    if (options.headers) {
      Object.assign(headers, options.headers);
    }

    console.log("Request headers:", headers);

    try {
      const response = await fetch(`${endpoint}`, {
        ...options,
        headers,
      });

      console.log("Response status:", response.status);
      console.log("Response headers:", Object.fromEntries(response.headers.entries()));

      if (response.status === 401) {
        console.error("Unauthorized - removing token");
        localStorage.removeItem("accessToken");
        throw new Error("Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.");
      }

      if (!response.ok) {
        const errorText = await response.text();
        console.error("=== API ERROR DEBUG ===");
        console.error("Status:", response.status);
        console.error("Status Text:", response.statusText);
        console.error("Error Response:", errorText);

        let errorData = {};
        try {
          errorData = JSON.parse(errorText);
        } catch (e) {
          console.error("Could not parse error response as JSON");
        }

        if (errorData && typeof errorData === "object") {
          if ("errors" in errorData) {
            const errors = (errorData as any).errors;
            const errorMessages = Object.entries(errors)
              .map(([field, messages]) => `${field}: ${(messages as string[]).join(", ")}`)
              .join("\n");
            throw new Error(`Lỗi validation: \n${errorMessages}`);
          }
          if ("message" in errorData) {
            throw new Error(`API Error: ${(errorData as any).message}`);
          }
          if ("title" in errorData) {
            throw new Error(`API Error: ${(errorData as any).title}`);
          }
        }

        throw new Error(`API error: ${response.status} - ${response.statusText}\n${errorText}`);
      }

      const responseText = await response.text();
      if (!responseText) return null as T;
      return JSON.parse(responseText);
    } catch (error) {
      console.error("Request failed:", error);
      throw error;
    }
  }

  static async getRoomTypes(): Promise<RoomType[]> {
    try {
      const response = await this.request<{ data: RoomType[]; success: boolean; message: string } | RoomType[]>(
        "/api/Room/types"
      );
      if (Array.isArray(response)) {
        return response;
      } else if (response && typeof response === "object" && "data" in response) {
        return (response as any).data || [];
      }
      return [];
    } catch (error) {
      console.error("Error getting room types:", error);
      throw error;
    }
  }

  static async getAllRooms(): Promise<Room[]> {
    try {
      const response = await this.request<Room[] | { data: Room[] }>("/api/Room");
      console.log("getAllRooms response:", response);
      if (Array.isArray(response)) {
        return response;
      } else if (response && typeof response === "object" && "data" in response) {
        return (response as any).data || [];
      }
      return [];
    } catch (error) {
      console.error("Error getting all rooms:", error);
      throw error;
    }
  }

  static async searchRooms(params: SearchParams): Promise<SearchResponse> {
    try {
      const query = new URLSearchParams();
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) query.append(key, value.toString());
      });
      console.log("Searching rooms with params:", params);

      const response = await this.request<
        SearchResponse | { rooms: Room[]; totalCount: number; totalPages: number; pageNumber: number; pageSize: number }
      >(`/api/Room/search?${query}`);

      console.log("searchRooms response:", response);

      if (response && typeof response === "object") {
        return {
          rooms: (response as any).rooms || [],
          totalCount: (response as any).totalCount || 0,
          totalPages: (response as any).totalPages || 0,
          pageNumber: (response as any).pageNumber || 1,
          pageSize: (response as any).pageSize || 10,
        };
      }

      return {
        rooms: [],
        totalCount: 0,
        totalPages: 0,
        pageNumber: 1,
        pageSize: 10,
      };
    } catch (error) {
      console.error("Error searching rooms:", error);
      throw error;
    }
  }

  static async getRoomById(id: string): Promise<Room> {
    try {
      return await this.request(`/api/Room/${id}`);
    } catch (error) {
      console.error("Error getting room by id:", error);
      throw error;
    }
  }

  static async deleteRoom(id: string): Promise<void> {
    try {
      await this.request(`/api/Room/${id}`, { method: "DELETE" });
    } catch (error) {
      console.error("Error deleting room:", error);
      throw error;
    }
  }

  static async getRoomsByOwner(ownerId: string): Promise<Room[]> {
    try {
      const response = await this.request<Room[] | { data: Room[] }>(`/api/Room/owner/${ownerId}`);
      if (Array.isArray(response)) {
        return response;
      } else if (response && typeof response === "object" && "data" in response) {
        return (response as any).data || [];
      }
      return [];
    } catch (error) {
      console.error("Error getting rooms by owner:", error);
      throw error;
    }
  }
}

// Token validation utility
const validateToken = (): { isValid: boolean; ownerId: string | null } => {
  const token = localStorage.getItem("accessToken");
  if (!token) {
    console.log("No token found in localStorage");
    return { isValid: false, ownerId: null };
  }

  try {
    const parts = token.split(".");
    if (parts.length !== 3) {
      console.log("Invalid token format");
      return { isValid: false, ownerId: null };
    }

    const payload = JSON.parse(atob(parts[1]));
    const currentTime = Math.floor(Date.now() / 1000);

    if (payload.exp && payload.exp < currentTime) {
      console.log("Token has expired");
      localStorage.removeItem("accessToken");
      return { isValid: false, ownerId: null };
    }

    // Kiểm tra nhiều trường có thể chứa định danh người dùng
    const ownerId = payload.sub || payload.username || payload.email || payload.id || payload.user_name || null;
    if (!ownerId) {
      console.log("No user identifier found in token payload. Available fields:", Object.keys(payload));
      return { isValid: false, ownerId: null };
    }

    console.log("Token is valid, ownerId:", ownerId);
    return { isValid: true, ownerId };
  } catch (error) {
    console.error("Error validating token:", error);
    localStorage.removeItem("accessToken");
    return { isValid: false, ownerId: null };
  }
};

// Toast Hook
const useToast = () => {
  const [toasts, setToasts] = useState<Array<{ id: string; title: string; description: string; variant?: string }>>([]);

  const toast = ({
    title,
    description,
    variant = "default",
  }: { title: string; description: string; variant?: string }) => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, title, description, variant }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  };

  const ToastContainer = () => (
    <div className="fixed top-4 right-4 z-50 space-y-2">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`p-4 rounded-lg shadow-lg max-w-sm ${toast.variant === "destructive" ? "bg-red-500 text-white" : "bg-green-500 text-white"}`}
        >
          <div className="font-semibold">{toast.title}</div>
          <div className="text-sm">{toast.description}</div>
        </div>
      ))}
    </div>
  );

  return { toast, ToastContainer };
};

const STATUS_OPTIONS = [
  { value: "available", label: "Còn trống", color: "bg-green-100 text-green-800" },
  { value: "occupied", label: "Đã thuê", color: "bg-red-100 text-red-800" },
  { value: "maintenance", label: "Bảo trì", color: "bg-yellow-100 text-yellow-800" },
];

interface Field {
  name: string;
  type: string;
  className: string;
  placeholder: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const Field: React.FC<Field> = ({ name, type, className, placeholder, value, onChange }) => (
  <input name={name} type={type} className={className} placeholder={placeholder} value={value} onChange={onChange} />
);

export default function RoomList() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [roomTypes, setRoomTypes] = useState<RoomType[]>([]);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [ownerId, setOwnerId] = useState<string | null>(null);

  // Search filters
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [district, setDistrict] = useState("");
  const [roomTypeFilter, setRoomTypeFilter] = useState("");

  const { toast, ToastContainer } = useToast();

  // Check token and get ownerId on component mount
  useEffect(() => {
    const { isValid, ownerId } = validateToken();
    if (!isValid) {
      setError("Phiên đăng nhập không hợp lệ. Vui lòng đăng nhập lại.");
      return;
    }
    if (!ownerId) {
      setError("Không tìm thấy định danh người dùng trong token. Vui lòng đăng nhập lại.");
      return;
    }
    setOwnerId(ownerId);
    loadRoomTypes();
  }, []);

  // Load rooms when ownerId or filters change
  useEffect(() => {
    if (ownerId) {
      loadRooms();
    }
  }, [ownerId, searchTerm, statusFilter, minPrice, maxPrice, district, roomTypeFilter]);

  const loadRoomTypes = async () => {
    const { isValid } = validateToken();
    if (!isValid) {
      setError("Phiên đăng nhập không hợp lệ. Vui lòng đăng nhập lại.");
      return;
    }

    try {
      const types = await RoomAPI.getRoomTypes();
      console.log("Room types loaded:", types);
      setRoomTypes(Array.isArray(types) ? types : []);
    } catch (err) {
      console.error("Error loading room types:", err);
      setError(err instanceof Error ? err.message : "Không thể tải danh sách loại phòng");
      setRoomTypes([]);
    }
  };

  const loadRooms = async () => {
    if (!ownerId) {
      setError("Không tìm thấy định danh người dùng trong token.");
      return;
    }

    setIsLoading(true);
    setError(null);
    try {
      console.log("Fetching rooms for ownerId:", ownerId);
      let allRooms = await RoomAPI.getRoomsByOwner(ownerId);
      console.log("Rooms response:", allRooms);

      // Apply local filters
      let filteredRooms = allRooms;

      if (searchTerm) {
        filteredRooms = filteredRooms.filter(
          (room) =>
            room.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (room.address && room.address.toLowerCase().includes(searchTerm.toLowerCase()))
        );
      }

      if (statusFilter !== "all") {
        filteredRooms = filteredRooms.filter(
          (room) => room.status && room.status.toLowerCase() === statusFilter.toLowerCase()
        );
      }

      if (district) {
        filteredRooms = filteredRooms.filter(
          (room) => room.address && room.address.toLowerCase().includes(district.toLowerCase())
        );
      }

      if (roomTypeFilter) {
        filteredRooms = filteredRooms.filter((room) => room.roomTypeId === roomTypeFilter);
      }

      if (minPrice) {
        filteredRooms = filteredRooms.filter((room) => room.price >= Number.parseFloat(minPrice));
      }

      if (maxPrice) {
        filteredRooms = filteredRooms.filter((room) => room.price <= Number.parseFloat(maxPrice));
      }

      console.log("Filtered rooms:", filteredRooms);
      setRooms(filteredRooms);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Có lỗi khi tải danh sách phòng";
      setError(errorMessage);
      console.error("Load rooms error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (roomId: string) => {
    const { isValid } = validateToken();
    if (!isValid) {
      setError("Phiên đăng nhập không hợp lệ. Vui lòng đăng nhập lại.");
      return;
    }

    if (!confirm("Bạn có chắc muốn xóa phòng này?")) return;

    try {
      await RoomAPI.deleteRoom(roomId);
      toast({ title: "Thành công", description: "Phòng đã được xóa" });
      loadRooms();
    } catch (err) {
      const message = err instanceof Error ? err.message : "Có lỗi xảy ra";
      toast({
        title: "Lỗi",
        description: message,
        variant: "destructive",
      });
      console.error("Delete error:", err);
    }
  };

  const handleViewRoom = async (room: Room) => {
    const { isValid } = validateToken();
    if (!isValid) {
      setError("Phiên đăng nhập không hợp lệ. Vui lòng đăng nhập lại.");
      return;
    }

    try {
      const freshRoom = await RoomAPI.getRoomById(room.roomId);
      setSelectedRoom(freshRoom);
    } catch {
      setSelectedRoom(room);
    }
  };

const openCreateForm = () => {
  const { isValid, ownerId } = validateToken();
  if (!isValid) {
    setError("Phiên đăng nhập không hợp lệ. Vui lòng đăng nhập lại.");
    return;
  }
  if (!ownerId) {
    setError("Không tìm thấy định danh người dùng trong token. Vui lòng đăng nhập lại.");
    return;
  }

  // Giải mã token để lấy user_name
  const token = localStorage.getItem("accessToken");
  let userName = ownerId; // Fallback là ownerId
  if (token) {
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      userName = payload.user_name || payload.username || payload.name || ownerId; // Ưu tiên user_name
    } catch (error) {
      console.error("Error decoding token for user_name:", error);
    }
  }

  // Chuyển hướng với user_name qua query parameter
  window.location.href = `/rooms/create?user_name=${encodeURIComponent(userName)}`;
};

  const getStatusInfo = (status: string) => {
    return STATUS_OPTIONS.find((s) => s.value === status.toLowerCase()) || STATUS_OPTIONS[0];
  };

  const stats = {
    total: rooms.length,
    available: rooms.filter((r) => r.status?.toLowerCase() === "available").length,
    occupied: rooms.filter((r) => r.status?.toLowerCase() === "occupied").length,
    maintenance: rooms.filter((r) => r.status?.toLowerCase() === "maintenance").length,
  };

  const selectClassName =
    "w-full px-3 py-2 border border-gray-300 rounded-md bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors";

  if (!validateToken().isValid) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full">
          <div className="text-center">
            <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
            <h2 className="text-xl font-semibold mb-2">Phiên đăng nhập không hợp lệ</h2>
            <p className="text-gray-600 mb-4">Vui lòng đăng nhập lại để tiếp tục sử dụng.</p>
            <button
              onClick={() => (window.location.href = "/login")}
              className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Đăng nhập
            </button>
          </div>
        </div>
      </div>
    );
  }

  const RoomCard = ({ room }: { room: Room }) => {
    const statusInfo = getStatusInfo(room.status || "available");
    const mainImage = room.roomImages?.find((img) => img.isMain) || room.roomImages?.[0];
    const dropdownId = `dropdown-${room.roomId}`;

    return (
      <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow">
        <div className="p-4 border-b">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="font-semibold text-lg line-clamp-1">{room.title}</h3>
              {room.address && (
                <div className="flex items-center gap-1 text-sm text-gray-500 mt-1">
                  <MapPin className="h-3 w-3" />
                  <span className="line-clamp-1">{room.address}</span>
                </div>
              )}
              {room.roomType && <div className="text-xs text-blue-600 mt-1">{room.roomType.name}</div>}
              <div className="text-xs text-gray-500 mt-1">Chủ sở hữu: {room.ownerId}</div>
            </div>
            <div className="flex items-center gap-2 ml-2">
              <span className={`px-2 py-1 text-xs rounded-full ${statusInfo.color}`}>{statusInfo.label}</span>
              {room.flagPriority && (
                <span className="px-2 py-1 text-xs rounded-full bg-purple-100 text-purple-800">Ưu tiên</span>
              )}
              <div className="relative">
                <button
                  onClick={() => setOpenDropdown(openDropdown === dropdownId ? null : dropdownId)}
                  className="p-1 hover:bg-gray-50 rounded"
                >
                  <MoreVertical className="h-4 w-4" />
                </button>
                {openDropdown === dropdownId && (
                  <div className="absolute right-0 mt-1 w-48 bg-white rounded-md shadow-lg border z-10">
                    <button
                      onClick={() => {
                        handleViewRoom(room);
                        setOpenDropdown(null);
                      }}
                      className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 flex items-center"
                    >
                      <Eye className="h-4 w-4 mr-2" />
                      Xem chi tiết
                    </button>
                    <button
                      onClick={() => {
                        handleDelete(room.roomId);
                        setOpenDropdown(null);
                      }}
                      className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 text-red-600 flex items-center"
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Xóa
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        <div className="p-4">
          {mainImage && (
            <img
              src={mainImage.imageUrl || "/placeholder.svg?height=150&width=300"}
              alt={room.title}
              className="w-full h-32 object-cover rounded mb-3"
            />
          )}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-2xl font-bold text-blue-600">{room.price.toLocaleString("vi-VN")} VNĐ</span>
              <span className="text-sm text-gray-500">{room.area}m²</span>
            </div>
            {room.description && <p className="text-sm text-gray-500 line-clamp-2">{room.description}</p>}
            {room.roomAmenities?.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-2">
                {room.roomAmenities.slice(0, 3).map((amenity, index) => (
                  <span key={index} className="px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded border">
                    {amenity.name}
                  </span>
                ))}
                {room.roomAmenities.length > 3 && (
                  <span className="px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded border">
                    +{room.roomAmenities.length - 3}
                  </span>
                )}
              </div>
            )}
            <div className="text-xs text-gray-500">
              Trạng thái: {room.flagActive ? "Hoạt động" : "Không hoạt động"}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Quản lý phòng trọ</h1>
            <p className="text-gray-600">Danh sách phòng của {ownerId || "người dùng"}</p>
          </div>
          <button
            onClick={openCreateForm}
            className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 flex items-center"
          >
            <Plus className="h-4 w-4 mr-2" />
            Thêm phòng mới
          </button>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-md p-4 flex items-center">
            <AlertCircle className="h-4 w-4 text-red-500 mr-2" />
            <span className="text-red-700">{error}</span>
            {error.includes("đăng nhập") && (
              <button
                onClick={() => (window.location.href = "/login")}
                className="ml-4 px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600"
              >
                Đăng nhập
              </button>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Tổng số phòng</p>
                <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
              </div>
              <Home className="h-8 w-8 text-gray-400" />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Phòng trống</p>
                <p className="text-2xl font-bold text-green-600">{stats.available}</p>
              </div>
              <div className="h-8 w-8 rounded-full bg-green-500" />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Đã thuê</p>
                <p className="text-2xl font-bold text-red-600">{stats.occupied}</p>
              </div>
              <Users className="h-8 w-8 text-gray-400" />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Bảo trì</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.maintenance}</p>
              </div>
              <Wrench className="h-8 w-8 text-gray-400" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
            <Field
              name="searchTerm"
              type="text"
              className="block w-full rounded-md border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 text-sm sm:text-base"
              placeholder="Tìm kiếm theo tiêu đề..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Field
              name="district"
              type="text"
              className="block w-full rounded-md border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 text-sm sm:text-base"
              placeholder="Quận/huyện"
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
            />
            <select
              value={roomTypeFilter}
              onChange={(e) => setRoomTypeFilter(e.target.value)}
              className={selectClassName}
            >
              <option value="">Tất cả loại phòng</option>
              {roomTypes.map((type) => (
                <option key={type.roomTypeId || `filter-${type.name}`} value={type.roomTypeId}>
                  {type.name}
                </option>
              ))}
            </select>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className={selectClassName}>
              <option value="all">Tất cả trạng thái</option>
              {STATUS_OPTIONS.map((status) => (
                <option key={status.value} value={status.value}>
                  {status.label}
                </option>
              ))}
            </select>
            <Field
              name="minPrice"
              type="number"
              className="block w-full rounded-md border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 text-sm sm:text-base"
              placeholder="Giá tối thiểu"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
            />
            <Field
              name="maxPrice"
              type="number"
              className="block w-full rounded-md border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 text-sm sm:text-base"
              placeholder="Giá tối đa"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
            />
          </div>
        </div>

        {isLoading && (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
            <span className="ml-2 text-gray-600">Đang tải dữ liệu...</span>
          </div>
        )}

        {!isLoading && rooms.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-center py-8">
              <Home className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2 text-gray-900">Không tìm thấy phòng nào</h3>
              <p className="text-gray-600 mb-4">
                {searchTerm || statusFilter !== "all" || minPrice || maxPrice || district || roomTypeFilter
                  ? "Thử thay đổi bộ lọc để xem thêm phòng"
                  : "Bạn chưa có phòng trọ nào. Hãy thêm phòng đầu tiên!"}
              </p>
              {!searchTerm && statusFilter === "all" && !minPrice && !maxPrice && !district && !roomTypeFilter && (
                <button
                  onClick={openCreateForm}
                  className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 flex items-center mx-auto"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Thêm phòng đầu tiên
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rooms.map((room) => (
              <RoomCard key={room.roomId} room={room} />
            ))}
          </div>
        )}

        {selectedRoom && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-4xl max-h-[90vh] overflow-y-auto w-full">
              <div className="p-6 border-b">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-semibold">{selectedRoom.title}</h2>
                    {selectedRoom.roomType && <p className="text-sm text-blue-600">{selectedRoom.roomType.name}</p>}
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2 py-1 text-xs rounded-full ${getStatusInfo(selectedRoom.status || "available").color}`}
                    >
                      {getStatusInfo(selectedRoom.status || "available").label}
                    </span>
                    {selectedRoom.flagPriority && (
                      <span className="px-2 py-1 text-xs rounded-full bg-purple-100 text-purple-800">Ưu tiên</span>
                    )}
                    <button onClick={() => setSelectedRoom(null)} className="p-1 hover:bg-gray-100 rounded">
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>
              <div className="p-6 space-y-6">
                {selectedRoom.roomImages?.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="font-semibold">Hình ảnh</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {selectedRoom.roomImages.map((image, index) => (
                        <div key={index} className="relative">
                          <img
                            src={image.imageUrl || "/placeholder.svg?height=200&width=300"}
                            alt={selectedRoom.title}
                            className="w-full h-40 object-cover rounded border"
                          />
                          {image.isMain && (
                            <span className="absolute top-2 left-2 bg-blue-500 text-white text-xs px-2 py-1 rounded">
                              Ảnh chính
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold mb-2">Thông tin cơ bản</h3>
                      <div className="space-y-2">
                        {selectedRoom.address && (
                          <div className="flex items-center gap-2">
                            <MapPin className="h-4 w-4 text-gray-500" />
                            <span className="text-sm">{selectedRoom.address}</span>
                          </div>
                        )}
                        <div className="flex items-center gap-2">
                          <span className="text-sm">{selectedRoom.area}m²</span>
                        </div>
                        <div className="text-sm text-gray-500">Mã phường: {selectedRoom.wardId}</div>
                        <div className="text-sm text-gray-500">Chủ sở hữu: {selectedRoom.ownerId}</div>
                        <div className="text-sm text-gray-500">
                          Trạng thái: {selectedRoom.flagActive ? "Hoạt động" : "Không hoạt động"}
                        </div>
                        <div className="text-sm text-gray-500">
                          Ưu tiên: {selectedRoom.flagPriority ? "Có" : "Không"}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-blue-600">
                      {selectedRoom.price.toLocaleString("vi-VN")} VNĐ
                    </div>
                    <div className="text-sm text-gray-500">/ tháng</div>
                  </div>
                </div>
                {selectedRoom.description && (
                  <div className="space-y-2">
                    <h3 className="font-semibold">Mô tả</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{selectedRoom.description}</p>
                  </div>
                )}
                {selectedRoom.roomAmenities?.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="font-semibold">Tiện ích</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {selectedRoom.roomAmenities.map((amenity, index) => (
                        <div key={index} className="flex flex-col">
                          <span className="px-2 py-1 text-sm bg-gray-100 text-gray-700 rounded w-fit">
                            {amenity.name}
                          </span>
                          {amenity.description && (
                            <span className="text-xs text-gray-500 mt-1">{amenity.description}</span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                <div className="flex gap-3 pt-4 border-t">
                  <button
                    onClick={() => setSelectedRoom(null)}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    Đóng
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      <ToastContainer />
    </div>
  );
}