import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";


// SVG Icons
const CheckCircleIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="48"
    height="48"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-12 w-12 text-green-500"
  >
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
    <polyline points="22 4 12 14.01 9 11.01"></polyline>
  </svg>
);

const AlertCircleIcon = () => (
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
    className="h-5 w-5 text-red-500"
  >
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="12" x2="12" y1="8" y2="12"></line>
    <line x1="12" x2="12.01" y1="16" y2="16"></line>
  </svg>
);

interface StatusMessage {
  success: boolean;
  message: string;
}



const VerifyEmailToken: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [status, setStatus] = useState<StatusMessage | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const verifyToken = async () => {
      const params = new URLSearchParams(location.search);
      const token = params.get("token");

      if (!token) {
        setStatus({ success: false, message: "Không tìm thấy token xác minh." });
        setIsLoading(false);
        // setTimeout(() => navigate("/login", { state: { message: "Token xác minh không hợp lệ." } }), 3000);
        return;
      }

      try {
        const response = await axios.get(`/api/User/verify-email`, {
          params: { token },
          headers: { "Content-Type": "application/json" },
          timeout: 15000,
        });

        if ([200, 201].includes(response.status)) {
          setStatus({
            success: true,
            message: "Xác minh email thành công! Đang chuyển hướng đến trang đăng nhập...",
          });
          setTimeout(
            () =>
              navigate("/login", {
                state: { message: "Bạn đã xác minh thành công, vui lòng đăng nhập." },
              }),
            2000
          );
        }
      } catch (error: any) {
        let errorMessage = "Đã xảy ra lỗi khi xác minh token. Vui lòng thử lại.";
        if (error.response) {
          const { status, data } = error.response;
          if (status === 400) errorMessage = data.message || "Token không hợp lệ";
          else if (status === 401) errorMessage = "Token không chính xác";
          else if (status === 422) errorMessage = "Token đã hết hạn";
          else if (status === 429) errorMessage = "Quá nhiều yêu cầu. Vui lòng thử lại sau";
        }
        setStatus({ success: false, message: errorMessage });
        setTimeout(() => navigate("/login", { state: { message: errorMessage } }), 3000);
      } finally {
        setIsLoading(false);
      }
    };

    verifyToken();
  }, [location, navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-blue-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 text-center max-w-md w-full">
        {isLoading ? (
          <>
            <div className="flex justify-center mb-6">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-500"></div>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Đang xác minh...</h2>
            <p className="text-gray-600">Vui lòng đợi trong giây lát.</p>
          </>
        ) : (
          <>
            <div className="flex justify-center mb-6">
              {status?.success ? <CheckCircleIcon /> : <AlertCircleIcon />}
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {status?.success ? "Xác Minh Thành Công" : "Xác Minh Thất Bại"}
            </h2>
            <p className={`text-gray-600 mb-6 ${status?.success ? "text-green-600" : "text-red-600"}`}>
              {status?.message}
            </p>
            <div className="flex justify-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-500"></div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default VerifyEmailToken;