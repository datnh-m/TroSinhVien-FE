import instance from "../components/interceptor/axiosInstance";
import type { Location } from "../types/location";

export const LocationService = {
  getProvinces: async (): Promise<Location[]> => {
    const res = await instance.get<Location[]>(`/Location/provinces`);
    return res.data;
  },

  getProvinceByCode: async (code: string): Promise<Location> => {
    const res = await instance.get<Location>(`/Location/provinces/${code}`);
    return res.data;
  },

  // Lấy district và province từ wardCode bằng cách gọi tuần tự các API hiện có
  getDistrictAndProvinceByWardCode: async (
    wardCode: string
  ): Promise<Location> => {
    // Lấy thông tin ward
    const wardRes = await instance.get<Location>(
      `/Location/wards/code/${wardCode}`
    );
    const ward = wardRes.data;

    // Lấy thông tin district từ ward.districtCode
    const districtRes = await instance.get<Location>(
      `/Location/districts/code/${ward.districtCode}`
    );
    const district = districtRes.data;

    // Lấy thông tin province từ district.provinceCode
    const provinceRes = await instance.get<Location>(
      `/Location/provinces/${district.provinceCode}`
    );
    const province = provinceRes.data;

    // Trả về object Location với đầy đủ thông tin
    return {
      ...ward,
      districtCode: district.code,
      districtName: district.name,
      provinceCode: district.provinceCode,
      provinceName: province.name,
    };
  },

  getDistrictsByProvinceCode: async (
    provinceCode: string
  ): Promise<Location[]> => {
    const res = await instance.get<Location[]>(
      `/Location/districts/${provinceCode}`
    );
    return res.data;
  },

  getDistrictByCode: async (code: string): Promise<Location> => {
    const res = await instance.get<Location>(
      `/Location/districts/code/${code}`
    );
    return res.data;
  },

  getWardsByDistrictCode: async (districtCode: string): Promise<Location[]> => {
    const res = await instance.get<Location[]>(
      `/Location/wards/${districtCode}`
    );
    return res.data;
  },

  getWardByCode: async (code: string): Promise<Location> => {
    const res = await instance.get<Location>(`/Location/wards/code/${code}`);
    return res.data;
  },
};
