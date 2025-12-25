
import type React from "react";
import { useState, useRef, useEffect, useCallback } from "react";
import axios from "axios";

interface OTPVerificationProps {
  email: string;
  onVerificationSuccess: () => void;
  onBackToSignup?: () => void;
}

interface StatusMessage {
  success: boolean;
  message: string;
}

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

const ShieldCheckIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="64"
    height="64"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-16 w-16 text-teal-500"
  >
    <path d="M9 12l2 2 4-4"></path>
    <path d="M21 12c0 1-1 1-1 1s-1 0-1-1 1-1 1-1 1 0 1 1"></path>
    <path d="M16 12c0 1-1 1-1 1s-1 0-1-1 1-1 1-1 1 0 1 1"></path>
    <path d="M11 12c0 1-1 1-1 1s-1 0-1-1 1-1 1-1 1 0 1 1"></path>
    <path d="M6 12c0 1-1 1-1 1s-1 0-1-1 1-1 1-1 1 0 1 1"></path>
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

const OTPVerification: React.FC<OTPVerificationProps> = ({
  email,
  onVerificationSuccess,
  onBackToSignup
}) => {
  const [otp, setOtp] = useState<string[]>(Array(6).fill(""));
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [status, setStatus] = useState<StatusMessage | null>(null);
  const [countdown, setCountdown] = useState(0);
  const [isVerified, setIsVerified] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const inputRefs = useRef<(HTMLInputElement | null)[]>(Array(6).fill(null));

  const MAX_ATTEMPTS = 5;

  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  useEffect(() => {
    const handleResize = () => setOtp(prev => [...prev]);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const clearOTPInputs = useCallback(() => {
    setOtp(Array(6).fill(""));
    inputRefs.current[0]?.focus();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
    const value = e.target.value.replace(/\D/g, "");
    const newOtp = [...otp];

    if (value === "") {
      newOtp[index] = "";
      setOtp(newOtp);
      if (index > 0) inputRefs.current[index - 1]?.focus();
      return;
    }

    const digit = value.slice(-1);
    newOtp[index] = digit;
    setOtp(newOtp);

    if (status && !status.success) setStatus(null);

    if (digit && index < 5) inputRefs.current[index + 1]?.focus();

    if (newOtp.every(d => d) && newOtp.join("").length === 6) {
      handleVerifyOTP(newOtp.join(""));
    }
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
    if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
    if (e.key === "ArrowRight" && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pasteData = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (!pasteData) return;

    const newOtp = Array(6).fill("");
    for (let i = 0; i < pasteData.length && i < 6; i++) {
      newOtp[i] = pasteData[i];
    }
    setOtp(newOtp);

    const focusIndex = Math.min(pasteData.length - 1, 5);
    inputRefs.current[focusIndex]?.focus();

    if (pasteData.length === 6) handleVerifyOTP(pasteData);
  };

  const handleVerifyOTP = async (otpCode: string) => {
    if (otpCode.length !== 6) {
      setStatus({ success: false, message: "Vui lòng nhập đủ 6 số OTP" });
      return;
    }

    if (attempts >= MAX_ATTEMPTS) {
      setStatus({
        success: false,
        message: `Bạn đã nhập sai quá ${MAX_ATTEMPTS} lần. Vui lòng yêu cầu mã mới.`
      });
      clearOTPInputs();
      return;
    }

    setIsLoading(true);
    setStatus(null);

    try {
      const payload = {
        email: email.trim().toLowerCase(),
        code: otpCode
      };
      console.log("Sending OTP verification payload:", payload, "at:", new Date().toISOString());

      const token = localStorage.getItem("authToken"); // Thêm nếu cần token
      const response = await axios.post(
        `/api/User/verify-email`,
        payload,
        {
          headers: {
            "Content-Type": "application/json",
            ...(token && { "Authorization": `Bearer ${token}` })
          },
          timeout: 15000
        }
      );

      console.log("Verification response:", response.data);

      if ([200, 201].includes(response.status)) {
        setIsVerified(true);
        setStatus({
          success: true,
          message: "Xác minh thành công! Đang chuyển hướng..."
        });
        setTimeout(onVerificationSuccess, 2000);
      }
    } catch (error: any) {
      console.error("OTP verification error:", error.response?.data || error.message);
      setAttempts(prev => prev + 1);
      let errorMessage = "Đã xảy ra lỗi khi xác minh OTP. Vui lòng thử lại.";

      if (error.response) {
        const { status, data } = error.response;
        if (status === 400) errorMessage = data.message || "Mã OTP không hợp lệ";
        else if (status === 401) errorMessage = "Mã OTP không chính xác hoặc đã hết hạn";
        else if (status === 404) errorMessage = "Email không tồn tại";
        else if (status === 422) errorMessage = "Mã OTP đã hết hạn";
        else if (status === 429) errorMessage = "Quá nhiều yêu cầu. Vui lòng thử lại sau";
      }

      setStatus({ success: false, message: errorMessage });
      clearOTPInputs();
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOTP = async () => {
    if (countdown > 0 || isResending) return;
    setIsResending(true);
    setStatus(null);

    try {
      console.log("Resending OTP for email:", email);
      const response = await axios.post(
        `/api/User/resend-otp`,
        { email: email.trim().toLowerCase() },
        { headers: { "Content-Type": "application/json" } }
      );

      console.log("Resend OTP response:", response.data);
      if ([200, 201].includes(response.status)) {
        setStatus({
          success: true,
          message: "Mã OTP mới đã được gửi đến email của bạn."
        });
        setCountdown(60);
        setAttempts(0);
        clearOTPInputs();
      }
    } catch (error: any) {
      console.error("Resend OTP error:", error.response?.data || error.message);
      let errorMessage = "Không thể gửi lại mã OTP. Vui lòng thử lại sau.";
      if (error.response?.status === 429) {
        errorMessage = "Quá nhiều yêu cầu. Vui lòng thử lại sau ít phút.";
      }
      setStatus({ success: false, message: errorMessage });
    } finally {
      setIsResending(false);
    }
  };

  if (isVerified) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-cyan-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 text-center max-w-md w-full">
          <div className="flex justify-center mb-6">
            <CheckCircleIcon />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Xác Minh Thành Công!
          </h2>
          <p className="text-gray-600 mb-6">
            OTP của bạn đã được xác minh. Bạn sẽ được chuyển hướng...
          </p>
          <div className="flex justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-500"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-blue-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="flex flex-col lg:flex-row">
            <div className="lg:w-1/2 bg-gradient-to-r from-teal-500 to-cyan-600 p-12 text-white">
              <div className="flex items-center space-x-2 mb-12">
                <div className="bg-white/10 p-2 rounded-lg">
                  <ShieldCheckIcon />
                </div>
                <h2 className="text-2xl font-bold">Xác Minh OTP</h2>
              </div>
              <div className="space-y-6">
                <h1 className="text-4xl font-bold leading-tight">
                  Xác Minh Email Của Bạn
                </h1>
                <p className="text-lg text-cyan-100">
                  Chúng tôi đã gửi mã OTP 6 số đến email của bạn.
                </p>
                <div className="space-y-4 mt-8">
                  <div className="flex items-center space-x-3">
                    <div className="bg-white/20 rounded-full p-1">
                      <div className="h-4 w-4 bg-white rounded-full"></div>
                    </div>
                    <p>Bảo mật cao với xác minh 2 bước</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="bg-white/20 rounded-full p-1">
                      <div className="h-4 w-4 bg-white rounded-full"></div>
                    </div>
                    <p>Mã OTP có hiệu lực trong 10 phút</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2 p-8 lg:p-12">
              <div className="text-center mb-10">
                <h2 className="text-3xl font-bold text-gray-900">
                  Nhập Mã OTP
                </h2>
                <p className="mt-2 text-gray-600">
                  Mã xác minh đã được gửi đến
                </p>
                <p className="font-semibold text-teal-600 mt-2 break-all">
                  {email}
                </p>
              </div>
              {attempts > 0 && (
                <div className="text-center mb-4">
                  <p className="text-sm text-orange-600">
                    Số lần thử: {attempts}/{MAX_ATTEMPTS}
                  </p>
                </div>
              )}
              {status && (
                <div
                  className={`p-4 rounded-md mb-6 ${status.success
                    ? "bg-green-50 text-green-700"
                    : "bg-red-50 text-red-700"
                    }`}
                >
                  <div className="flex items-center justify-center space-x-2">
                    {status.success ? (
                      <div className="h-5 w-5 bg-green-500 rounded-full flex items-center justify-center">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-4 w-4 text-white"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                    ) : (
                      <AlertCircleIcon />
                    )}
                    <span className="text-sm">{status.message}</span>
                  </div>
                </div>
              )}
              <div className="mb-8">
                <div className="flex justify-center space-x-2 sm:space-x-3">
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      ref={(el) => { inputRefs.current[index] = el }}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleChange(e, index)}
                      onKeyDown={(e) => handleKeyDown(e, index)}
                      onPaste={handlePaste}
                      className={`w-12 h-12 sm:w-14 sm:h-14 text-2xl text-center font-bold border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-300 transition-all ${digit
                        ? "border-teal-500 bg-teal-50 text-teal-900"
                        : "border-gray-300 hover:border-gray-400"
                        } ${isLoading ? "bg-gray-100" : "bg-white"}`}
                      disabled={isLoading}
                      autoComplete="off"
                    />
                  ))}
                </div>
                <p className="text-xs text-gray-500 text-center mt-3">
                  Bạn có thể dán mã OTP hoặc dùng phím mũi tên để di chuyển
                </p>
              </div>
              <div className="space-y-4">
                <button
                  onClick={() => handleVerifyOTP(otp.join(""))}
                  disabled={isLoading || otp.join("").length !== 6 || attempts >= MAX_ATTEMPTS}
                  className="w-full py-3 px-4 bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 text-white font-medium rounded-lg shadow-sm disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  {isLoading ? (
                    <span className="flex items-center justify-center">
                      <svg
                        className="animate-spin -ml-1 mr-2 h-5 w-5 text-white"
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
                      Đang xác minh...
                    </span>
                  ) : (
                    "Xác Minh OTP"
                  )}
                </button>
                <div className="text-center pt-4">
                  <button
                    onClick={handleResendOTP}
                    disabled={countdown > 0 || isResending}
                    className="text-sm font-medium text-teal-600 hover:text-teal-500 disabled:text-gray-400 disabled:cursor-not-allowed"
                  >
                    {isResending ? (
                      <span className="flex items-center justify-center">
                        <svg
                          className="animate-spin -ml-1 mr-1 h-4 w-4"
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
                        Đang gửi...
                      </span>
                    ) : countdown > 0 ? (
                      `Gửi lại sau ${countdown}s`
                    ) : (
                      "Gửi lại mã OTP"
                    )}
                  </button>
                </div>
                {onBackToSignup && (
                  <div className="text-center pt-2">
                    <button
                      onClick={onBackToSignup}
                      className="text-sm text-gray-600 hover:text-gray-800"
                    >
                      ← Quay lại đăng ký
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OTPVerification;