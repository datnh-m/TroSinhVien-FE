import instance from "../components/interceptor/axiosInstance";
import type {
  PaginatedResponse,
  RoomDetail,
  RoomSearchParams,
  RoomType,
} from "../types/room";

// Service quản lý phòng trọ
export const RoomService = {
  // Lấy danh sách tất cả phòng
  getRooms: async (): Promise<RoomDetail[]> => {
    const res = await instance.get<{ data: RoomDetail[] }>(`/Room`);
    return res.data.data;
  },

  // Lấy chi tiết một phòng theo ID
  getRoomById: async (roomId: string): Promise<RoomDetail> => {
    const res = await instance.get<{ data: RoomDetail }>(`/Room/${roomId}`);
    return res.data.data; // Vì API trả về theo dạng { data: {...} }
  },

  // Lấy danh sách loại phòng
  getRoomTypes: async (): Promise<RoomType[]> => {
    const res = await instance.get<{ data: RoomType[] }>(`/Room/types`);
    return res.data.data;
  },

  // Lấy danh sách loại phòng
  getRoomTypesById: async (RoomTypeId: string): Promise<RoomType> => {
    const res = await instance.get<{ data: RoomType }>(
      `/Room/types/${RoomTypeId}`
    );

    return res.data.data; // lấy phần tử đầu tiên
  },

  // Gọi API search phòng có phân trang + filter
  searchRooms: async (
    params: RoomSearchParams
  ): Promise<PaginatedResponse<RoomDetail>> => {
    const res = await instance.get<{ data: PaginatedResponse<RoomDetail> }>(
      "/Room/search",
      {
        params,
      }
    );
    return res.data.data;
  },
};
