

import type React from "react";
import { useState, useEffect } from "react";
import { Formik, Form, Field, ErrorMessage, useFormikContext } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom"
import {
  HomeOutlined,
} from "@ant-design/icons"

// Interfaces 
interface Province {
  code: string;
  name: string;
  nameEn: string;
  fullName: string;
  fullNameEn: string;
  codeName: string;
}

interface District {
  code: string;
  name: string;
  nameEn: string;
  fullName: string;
  fullNameEn: string;
  codeName: string;
  provinceCode: string;
  provinceName: string;
}

interface Ward {
  code: string;
  name: string;
  nameEn: string;
  fullName: string;
  fullNameEn: string;
  codeName: string;
  districtCode: string;
  districtName: string;
}

interface SignupFormValues {
  userName: string;
  fullName: string;
  email: string;
  phone: string;
  dob: string;
  provinceCode: string;
  districtCode: string;
  wardCode: string;
  mst: string;
  password: string;
  roleId: string; // Thêm roleId
}

interface StatusMessage {
  success: boolean;
  message: string;
}

const initialValues: SignupFormValues = {
  userName: "",
  fullName: "",
  email: "",
  phone: "",
  dob: "",
  provinceCode: "",
  districtCode: "",
  wardCode: "",
  mst: "",
  password: "",
  roleId: "", // Khởi tạo roleId rỗng
};

const validationSchema = Yup.object({
  userName: Yup.string().required("Vui lòng nhập tên đăng nhập"),
  fullName: Yup.string().required("Vui lòng nhập họ và tên"),
  email: Yup.string().email("Email không hợp lệ").required("Vui lòng nhập email"),
  phone: Yup.string().required("Vui lòng nhập số điện thoại"),
  dob: Yup.string().required("Vui lòng chọn ngày sinh"),
  provinceCode: Yup.string().required("Vui lòng chọn tỉnh/thành phố"),
  districtCode: Yup.string().required("Vui lòng chọn quận/huyện"),
  wardCode: Yup.string().required("Vui lòng chọn phường/xã"),
  password: Yup.string().min(6, "Mật khẩu phải có ít nhất 6 ký tự").required("Vui lòng nhập mật khẩu"),
  roleId: Yup.string().required("Vui lòng chọn vai trò"), // Validation cho roleId
});

// SVG Icons 
const UserIcon = () => (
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
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
    <circle cx="12" cy="7" r="4"></circle>
  </svg>
);

const MailIcon = () => (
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
    <rect width="20" height="16" x="2" y="4" rx="2"></rect>
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
  </svg>
);

const PhoneIcon = () => (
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
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
  </svg>
);

const CalendarIcon = () => (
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
    <rect width="18" height="18" x="3" y="4" rx="2" ry="2"></rect>
    <line x1="16" x2="16" y1="2" y2="6"></line>
    <line x1="8" x2="8" y1="2" y2="6"></line>
    <line x1="3" x2="21" y1="10" y2="10"></line>
  </svg>
);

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

const KeyIcon = () => (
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
    <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"></path>
  </svg>
);

const CheckIcon = () => (
  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
  </svg>
);

// Component LocationSelectors 
const LocationSelectors = () => {
  const [provinces, setProvinces] = useState<Province[]>([]);
  const [districts, setDistricts] = useState<District[]>([]);
  const [wards, setWards] = useState<Ward[]>([]);
  const [isLoadingProvinces, setIsLoadingProvinces] = useState(false);
  const [isLoadingDistricts, setIsLoadingDistricts] = useState(false);
  const [isLoadingWards, setIsLoadingWards] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { values, setFieldValue } = useFormikContext<SignupFormValues>();

  // Fetch provinces on component mount
  useEffect(() => {
    fetchProvinces();
  }, []);

  // Fetch districts when province changes
  useEffect(() => {
    if (values.provinceCode) {
      fetchDistricts(values.provinceCode);
      setFieldValue("districtCode", "");
      setFieldValue("wardCode", "");
      setDistricts([]);
      setWards([]);
    } else {
      setDistricts([]);
      setWards([]);
    }
  }, [values.provinceCode, setFieldValue]);

  // Fetch wards when district changes
  useEffect(() => {
    if (values.districtCode) {
      fetchWards(values.districtCode);
      setFieldValue("wardCode", "");
      setWards([]);
    } else {
      setWards([]);
    }
  }, [values.districtCode, setFieldValue]);

  const fetchProvinces = async () => {
    setIsLoadingProvinces(true);
    setError(null);
    try {
      const response = await axios.get(`/api/Location/provinces`, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      console.log("Provinces API response:", {
        status: response.status,
        data: response.data,
      });

      if (response.status !== 200) {
        throw new Error(`HTTP status ${response.status}`);
      }

      let provincesData: Province[] = [];
      if (Array.isArray(response.data)) {
        provincesData = response.data;
      } else if (response.data && typeof response.data === "object") {
        provincesData = response.data.data || response.data.provinces || response.data.items || [];
        if (!Array.isArray(provincesData)) {
          provincesData = [];
        }
      } else {
        provincesData = [];
      }

      if (provincesData.length > 0) {
        setProvinces(provincesData);
      } else {
        setProvinces([]);
        setError("Dữ liệu tỉnh/thành phố không đúng định dạng hoặc rỗng");
      }
    } catch (error: any) {
      console.error("Error fetching provinces:", error);
      if (error.response) {
        setError(
          `Không thể tải danh sách tỉnh/thành phố: ${error.response.data?.message || error.response.statusText || "Lỗi không xác định"}`
        );
      } else if (error.request) {
        setError("Không thể tải danh sách tỉnh/thành phố: Lỗi kết nối hoặc CORS");
      } else {
        setError(`Không thể tải danh sách tỉnh/thành phố: ${error.message}`);
      }
      setProvinces([]);
    } finally {
      setIsLoadingProvinces(false);
    }
  };

  const fetchDistricts = async (provinceCode: string) => {
    if (!provinceCode) return;
    setIsLoadingDistricts(true);
    setError(null);
    try {
      const response = await axios.get(`/api/Location/districts/${provinceCode}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      console.log("Districts API response:", {
        status: response.status,
        data: response.data,
      });

      if (response.status !== 200) {
        throw new Error(`HTTP status ${response.status}`);
      }

      let districtsData: District[] = [];
      if (Array.isArray(response.data)) {
        districtsData = response.data;
      } else if (response.data && typeof response.data === "object") {
        districtsData = response.data.data || response.data.districts || response.data.items || [];
        if (!Array.isArray(districtsData)) {
          districtsData = [];
        }
      } else {
        districtsData = [];
      }

      if (districtsData.length > 0) {
        setDistricts(districtsData);
      } else {
        setDistricts([]);
        setError("Dữ liệu quận/huyện không đúng định dạng hoặc rỗng");
      }
    } catch (error: any) {
      console.error("Error fetching districts:", error);
      if (error.response) {
        setError(
          `Không thể tải danh sách quận/huyện: ${error.response.data?.message || error.response.statusText || "Lỗi không xác định"}`
        );
      } else if (error.request) {
        setError("Không thể tải danh sách quận/huyện: Lỗi kết nối hoặc CORS");
      } else {
        setError(`Không thể tải danh sách quận/huyện: ${error.message}`);
      }
      setDistricts([]);
    } finally {
      setIsLoadingDistricts(false);
    }
  };

  const fetchWards = async (districtCode: string) => {
    if (!districtCode) return;
    setIsLoadingWards(true);
    setError(null);
    try {
      const response = await axios.get(`/api/Location/wards/${districtCode}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      console.log("Wards API response:", {
        status: response.status,
        data: response.data,
      });

      if (response.status !== 200) {
        throw new Error(`HTTP status ${response.status}`);
      }

      let wardsData: Ward[] = [];
      if (Array.isArray(response.data)) {
        wardsData = response.data;
      } else if (response.data && typeof response.data === "object") {
        wardsData = response.data.data || response.data.wards || response.data.items || [];
        if (!Array.isArray(wardsData)) {
          wardsData = [];
        }
      } else {
        wardsData = [];
      }

      if (wardsData.length > 0) {
        setWards(wardsData);
      } else {
        setWards([]);
        setError("Dữ liệu phường/xã không đúng định dạng hoặc rỗng");
      }
    } catch (error: any) {
      console.error("Error fetching wards:", error);
      if (error.response) {
        setError(
          `Không thể tải danh sách phường/xã: ${error.response.data?.message || error.response.statusText || "Lỗi không xác định"}`
        );
      } else if (error.request) {
        setError("Không thể tải danh sách phường/xã: Lỗi kết nối hoặc CORS");
      } else {
        setError(`Không thể tải danh sách phường/xã: ${error.message}`);
      }
      setWards([]);
    } finally {
      setIsLoadingWards(false);
    }
  };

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
            <Field
              as="select"
              id="provinceCode"
              name="provinceCode"
              className="h-8 pl-10 block w-full rounded-md border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 sm:text-sm"
              disabled={isLoadingProvinces}
            >
              <option value="">Chọn tỉnh/thành phố</option>
              {provinces.map((province) => (
                <option key={province.code} value={province.code}>
                  {province.fullName}
                </option>
              ))}
            </Field>
            {isLoadingProvinces && (
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <svg
                  className="animate-spin h-5 w-5 text-gray-400"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
              </div>
            )}
          </div>
          <ErrorMessage name="provinceCode" component="div" className="mt-1 text-sm text-red-600" />
        </div>

        <div>
          <label htmlFor="districtCode" className="block text-sm font-medium text-gray-700 mb-1">
            Quận/Huyện <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <HomeIcon />
            </div>
            <Field
              as="select"
              id="districtCode"
              name="districtCode"
              className="h-8 pl-10 block w-full rounded-md border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 sm:text-sm"
              disabled={!values.provinceCode || isLoadingDistricts}
            >
              <option value="">Chọn quận/huyện</option>
              {districts.map((district) => (
                <option key={district.code} value={district.code}>
                  {district.fullName}
                </option>
              ))}
            </Field>
            {isLoadingDistricts && (
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <svg
                  className="animate-spin h-5 w-5 text-gray-400"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
              </div>
            )}
          </div>
          <ErrorMessage name="districtCode" component="div" className="mt-1 text-sm text-red-600" />
          {!values.provinceCode && <p className="mt-1 text-xs text-gray-500">Vui lòng chọn tỉnh/thành phố trước</p>}
        </div>

        <div>
          <label htmlFor="wardCode" className="block text-sm font-medium text-gray-700 mb-1">
            Phường/Xã <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <HomeIcon />
            </div>
            <Field
              as="select"
              id="wardCode"
              name="wardCode"
              className="h-8 pl-10 block w-full rounded-md border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 sm:text-sm"
              disabled={!values.districtCode || isLoadingWards}
            >
              <option value="">Chọn phường/xã</option>
              {wards.map((ward) => (
                <option key={ward.code} value={ward.code}>
                  {ward.fullName}
                </option>
              ))}
            </Field>
            {isLoadingWards && (
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <svg
                  className="animate-spin h-5 w-5 text-gray-400"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
              </div>
            )}
          </div>
          <ErrorMessage name="wardCode" component="div" className="mt-1 text-sm text-red-600" />
          {!values.districtCode && <p className="mt-1 text-xs text-gray-500">Vui lòng chọn quận/huyện trước</p>}
        </div>
      </div>
    </>
  );
};

// Component Signup 
const Signup: React.FC = () => {
  const [status, setStatus] = useState<StatusMessage | null>(null);
  const navigate = useNavigate();

  const handleSubmit = async (values: SignupFormValues, { setErrors }: any) => {
    try {
      const payload = {
        userName: values.userName,
        fullName: values.fullName,
        email: values.email.toLowerCase(),
        phone: values.phone,
        dob: values.dob,
        wardId: values.wardCode,
        mst: null,
        password: values.password,
        roleId: values.roleId, // Sử dụng roleId từ form values
      };

      console.log("Submitting form with payload:", payload);

      const response = await axios.post(`/api/User/register`, payload, {
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
      });

      console.log("API Response:", response.data);

      if (response.status === 200 || response.status === 201) {
        setStatus({ success: true, message: "Đăng ký thành công! Vui lòng kiểm tra email để xác thực." });
        setTimeout(() => {
          console.log("Navigating to OTP verification with email:", values.email);
          navigate("/otp-verification", { state: { email: values.email } });
        }, 2000);
      } else {
        setStatus({
          success: false,
          message: `Đăng ký không thành công. Lỗi: ${response.data?.message || response.statusText}`,
        });
      }
    } catch (error: any) {
      console.error("Registration error details:", {
        error: error,
        response: error.response,
        message: error.message,
        stack: error.stack,
      });

      if (error.response) {
        if (error.response.data?.errors) {
          setErrors(error.response.data.errors);
        }
        setStatus({
          success: false,
          message: error.response.data?.message || error.response.statusText || `Lỗi server: ${error.response.status}`,
        });
      } else if (error.request) {
        setStatus({
          success: false,
          message: "Không nhận được phản hồi từ server. Vui lòng kiểm tra kết nối mạng.",
        });
      } else {
        setStatus({
          success: false,
          message: `Lỗi khi thiết lập yêu cầu: ${error.message}`,
        });
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="flex flex-col lg:flex-row">
            {/* Left side - Image and info */}
            <div className="hidden md:block lg:w-1/2 bg-gradient-to-r from-teal-500 to-cyan-600 p-12 text-white">
              <div className="flex items-center space-x-2 mb-12">
                <Link to="/" className="flex items-center gap-2 text-2xl font-bold">
                  <HomeOutlined className="text-2xl" />
                  <span>Trọ Sinh Viên</span>
                </Link>
              </div>

              <div className="mt-8 space-y-6">
                <h1 className="text-4xl font-bold leading-tight">Tìm phòng trọ phù hợp với bạn</h1>
                <p className="text-lg text-cyan-100">
                  Đăng ký ngay hôm nay để khám phá hàng ngàn phòng trọ chất lượng với giá cả hợp lý.
                </p>

                <div className="space-y-4 mt-8">
                  <div className="flex items-center space-x-3">
                    <div className="bg-white/20 rounded-full p-2">
                      <CheckIcon />
                    </div>
                    <p>Tìm kiếm phòng trọ dễ dàng</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="bg-white/20 rounded-full p-2">
                      <CheckIcon />
                    </div>
                    <p>Đặt lịch xem phòng trực tuyến</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="bg-white/20 rounded-full p-2">
                      <CheckIcon />
                    </div>
                    <p>Thanh toán an toàn và bảo mật</p>
                  </div>
                </div>

                <div className="mt-8">
                  <a
                    href="/about-us"
                    className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-teal-700 bg-white hover:bg-teal-50 transition duration-200"
                  >
                    Về Chúng Tôi
                  </a>
                </div>
              </div>

              <div className="hidden lg:block mt-auto">
                <img
                  src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80"
                  alt="Phòng trọ"
                  className="rounded-lg shadow-lg mt-12 opacity-90"
                />
              </div>
            </div>

            {/* Right side - Form */}
            <div className="lg:w-1/2 p-8 lg:p-12">
              <div className="text-center mb-10">
                <h2 className="text-3xl font-bold text-gray-900">Đăng Ký Thuê Phòng Trọ</h2>
                <p className="mt-2 text-gray-600">Điền thông tin của bạn để bắt đầu</p>
              </div>

              <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={handleSubmit}>
                {({ isSubmitting, setFieldValue, values }) => (
                  <Form className="space-y-6">
                    {status && (
                      <div
                        className={`p-4 rounded-md ${
                          status.success
                            ? "bg-green-50 text-green-700 border border-green-200"
                            : "bg-red-50 text-red-700 border border-red-200"
                        }`}
                      >
                        {status.message}
                      </div>
                    )}

                    {/* Thêm chọn vai trò */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Vai Trò <span className="text-red-500">*</span>
                      </label>
                      <div className="flex gap-4">
                        <button
                          type="button"
                          onClick={() => setFieldValue("roleId", "1")}
                          className={`flex-1 py-2 px-4 rounded-md border text-sm font-medium transition-all duration-200 ${
                            values.roleId === "1"
                              ? "bg-teal-500 text-white border-teal-500"
                              : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                          }`}
                        >
                          Chủ Trọ
                        </button>
                        <button
                          type="button"
                          onClick={() => setFieldValue("roleId", "2")}
                          className={`flex-1 py-2 px-4 rounded-md border text-sm font-medium transition-all duration-200 ${
                            values.roleId === "2"
                              ? "bg-teal-500 text-white border-teal-500"
                              : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                          }`}
                        >
                          Sinh Viên
                        </button>
                      </div>
                      <ErrorMessage name="roleId" component="div" className="mt-1 text-sm text-red-600" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="userName" className="block text-sm font-medium text-gray-700 mb-1">
                          Tên Đăng Nhập <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <UserIcon />
                          </div>
                          <Field
                            name="userName"
                            type="text"
                            className="pl-10 h-8 block w-full rounded-md border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 sm:text-sm"
                            placeholder="Nhập tên đăng nhập"
                          />
                        </div>
                        <ErrorMessage name="userName" component="div" className="mt-1 text-sm text-red-600" />
                      </div>

                      <div>
                        <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-1">
                          Họ và Tên <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <UserIcon />
                          </div>
                          <Field
                            name="fullName"
                            type="text"
                            className="pl-10 h-8 block w-full rounded-md border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 sm:text-sm"
                            placeholder="Nhập họ và tên"
                          />
                        </div>
                        <ErrorMessage name="fullName" component="div" className="mt-1 text-sm text-red-600" />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                        Email <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <MailIcon />
                        </div>
                        <Field
                          name="email"
                          type="email"
                          className="h-8 pl-10 block w-full rounded-md border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 sm:text-sm"
                          placeholder="example@gmail.com"
                        />
                      </div>
                      <ErrorMessage name="email" component="div" className="mt-1 text-sm text-red-600" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                          Số Điện Thoại <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <PhoneIcon />
                          </div>
                          <Field
                            name="phone"
                            type="text"
                            className="h-8 pl-10 block w-full rounded-md border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 sm:text-sm"
                            placeholder="0912345678"
                          />
                        </div>
                        <ErrorMessage name="phone" component="div" className="mt-1 text-sm text-red-600" />
                      </div>

                      <div>
                        <label htmlFor="dob" className="block text-sm font-medium text-gray-700 mb-1">
                          Ngày Sinh <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <CalendarIcon />
                          </div>
                          <Field
                            name="dob"
                            type="date"
                            className="h-8 pl-10 block w-full rounded-md border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 sm:text-sm"
                          />
                        </div>
                        <ErrorMessage name="dob" component="div" className="mt-1 text-sm text-red-600" />
                      </div>
                    </div>

                    {/* Phần chọn địa chỉ */}
                    <div className="space-y-6">
                      <div className="p-4 bg-blue-50 rounded-md">
                        <h3 className="text-sm font-medium text-blue-800 mb-2">Thông tin địa chỉ</h3>
                        <p className="text-xs text-blue-600 mb-2">
                          Vui lòng chọn theo thứ tự: Tỉnh/Thành phố → Quận/Huyện → Phường/Xã
                        </p>
                        <LocationSelectors />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                        Mật Khẩu <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <KeyIcon />
                        </div>
                        <Field
                          name="password"
                          type="password"
                          className="h-8 pl-10 block w-full rounded-md border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 sm:text-sm"
                          placeholder="Nhập mật khẩu"
                        />
                      </div>
                      <ErrorMessage name="password" component="div" className="mt-1 text-sm text-red-600" />
                      <p className="mt-1 text-xs text-gray-500">Mật khẩu phải có ít nhất 6 ký tự</p>
                    </div>

                    <div>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 transition-all duration-200"
                      >
                        {isSubmitting ? (
                          <span className="flex items-center">
                            <svg
                              className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                              xmlns="http://www.w3.org/2000/svg"
                              fill="none"
                              viewBox="0 0 24 24"
                            >
                              <circle
                                className="opacity-25"
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="4"
                              ></circle>
                              <path
                                className="opacity-75"
                                fill="currentColor"
                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                              ></path>
                            </svg>
                            Đang xử lý...
                          </span>
                        ) : (
                          "Đăng Ký"
                        )}
                      </button>
                    </div>
                  </Form>
                )}
              </Formik>

              <div className="mt-6 text-center">
                <p className="text-sm text-gray-600">
                  Đã có tài khoản?{" "}
                  <a href="/login" className="font-medium text-teal-600 hover:text-teal-500">
                    Đăng nhập
                  </a>
                </p>
              </div>

              <div className="mt-8">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white text-gray-500">Hoặc đăng nhập với</span>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-3 gap-3">
                  <button className="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
                    <svg className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M6.29 18.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0020 3.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 0 4 0 001.27 5.477A4.073 4.073 0 01.8 7.713v.052A4.105 4.105 0 003.292 7.866a4.095 4.095 0 01-1.853.07 4.108 0 003.834 2.85A8.233 8.233 0 010 16.407a11.616 0 006.29 1.84" />
                    </svg>
                  </button>

                  <button className="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
                    <svg className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.504c.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0110 4.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64 639.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0020 10.017C20 4.484 15.522 0 10 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>

                  <button className="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
                    <svg className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" fill="currentColor" viewBox="0 0 24 24">
                      <path
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                        fill="#4285F4"
                      />
                      <path
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                        fill="#34A853"
                      />
                      <path
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                        fill="#FBBC05"
                      />
                      <path
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                        fill="#EA4335"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;