
import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import type { Province, District, Ward } from "./types";

interface LocationSelectorsProps {
  onWardSelect: (wardId: string) => void;
  onLocationChange: (location: { province: string; district: string; ward: string }) => void;
}

export const LocationSelectors: React.FC<LocationSelectorsProps> = ({ onWardSelect, onLocationChange }) => {
  const [provinces, setProvinces] = useState<Province[]>([]);
  const [districts, setDistricts] = useState<District[]>([]);
  const [wards, setWards] = useState<Ward[]>([]);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [provinceCode, setProvinceCode] = useState("");
  const [districtCode, setDistrictCode] = useState("");
  const [wardCode, setWardCode] = useState("");

  const fetchProvinces = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await axios.get(`/api/Location/provinces`);
      const provincesData = Array.isArray(response.data) ? response.data : response.data?.data || [];
      setProvinces(provincesData);
    } catch (err) {
      console.error("Error fetching provinces:", err);
      setError("Không thể tải danh sách tỉnh/thành phố");
      setProvinces([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchDistricts = useCallback(async (code: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await axios.get(`/api/Location/districts/${code}`);
      const districtsData = Array.isArray(response.data) ? response.data : response.data?.data || [];
      setDistricts(districtsData);
      setDistrictCode("");
      setWardCode("");
      setWards([]);
    } catch (err) {
      console.error("Error fetching districts:", err);
      setError("Không thể tải danh sách quận/huyện");
      setDistricts([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchWards = useCallback(async (code: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await axios.get(`/api/Location/wards/${code}`);
      const wardsData = Array.isArray(response.data) ? response.data : response.data?.data || [];
      setWards(wardsData);
      setWardCode("");
    } catch (err) {
      console.error("Error fetching wards:", err);
      setError("Không thể tải danh sách phường/xã");
      setWards([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProvinces();
  }, [fetchProvinces]);

  useEffect(() => {
    if (provinceCode) {
      fetchDistricts(provinceCode);
    } else {
      setDistricts([]);
      setDistrictCode("");
      setWardCode("");
      setWards([]);
    }
  }, [provinceCode, fetchDistricts]);

  useEffect(() => {
    if (districtCode) {
      fetchWards(districtCode);
    } else {
      setWards([]);
      setWardCode("");
    }
  }, [districtCode, fetchWards]);

  // Tách riêng onWardSelect
  useEffect(() => {
    if (wardCode) {
      onWardSelect(wardCode);
    }
  }, [wardCode, onWardSelect]);

  // Tách riêng onLocationChange và KHÔNG dùng trong vòng lặp setState
  useEffect(() => {
    const province = provinces.find((p) => p.code === provinceCode)?.fullName || "";
    const district = districts.find((d) => d.code === districtCode)?.fullName || "";
    const ward = wards.find((w) => w.code === wardCode)?.fullName || "";

    onLocationChange({ province, district, ward });
  }, [provinceCode, districtCode, wardCode, provinces, districts, wards]); // KHÔNG truyền onLocationChange vào dependencies

  const HomeIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5 text-gray-400"
    >
      <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
      <polyline points="9 22 9 12 15 12 15 22"></polyline>
    </svg>
  );

  return (
    <>
      {error && <div className="mb-4 p-3 bg-red-50 text-red-700 border border-red-200 rounded-md">{error}</div>}
      <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
        <div>
          <label htmlFor="provinceCode" className="block text-sm font-medium text-gray-700 mb-1">
            Tỉnh/Thành Phố <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <HomeIcon />
            </div>
            <select
              id="provinceCode"
              value={provinceCode}
              onChange={(e) => setProvinceCode(e.target.value)}
              className="h-8 pl-10 block w-full rounded-md border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 sm:text-sm"
              disabled={isLoading || provinces.length === 0}
            >
              <option value="">Chọn tỉnh/thành phố</option>
              {provinces.map((province) => (
                <option key={province.code} value={province.code}>
                  {province.fullName}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="districtCode" className="block text-sm font-medium text-gray-700 mb-1">
            Quận/Huyện <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <HomeIcon />
            </div>
            <select
              id="districtCode"
              value={districtCode}
              onChange={(e) => setDistrictCode(e.target.value)}
              className="h-8 pl-10 block w-full rounded-md border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 sm:text-sm"
              disabled={isLoading || !provinceCode || districts.length === 0}
            >
              <option value="">Chọn quận/huyện</option>
              {districts.map((district) => (
                <option key={district.code} value={district.code}>
                  {district.fullName}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="wardCode" className="block text-sm font-medium text-gray-700 mb-1">
            Phường/Xã <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <HomeIcon />
            </div>
            <select
              id="wardCode"
              value={wardCode}
              onChange={(e) => setWardCode(e.target.value)}
              className="h-8 pl-10 block w-full rounded-md border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 sm:text-sm"
              disabled={isLoading || !districtCode || wards.length === 0}
            >
              <option value="">Chọn phường/xã</option>
              {wards.map((ward) => (
                <option key={ward.code} value={ward.code}>
                  {ward.fullName}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </>
  );
};
