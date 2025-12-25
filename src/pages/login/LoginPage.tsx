

import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { Button, Input, Form, Modal, message } from "antd"
import {
    MailOutlined,
    LockOutlined,
    EyeOutlined,
    EyeInvisibleOutlined,
    HomeOutlined,
    CheckOutlined,
} from "@ant-design/icons"
import { useAuth } from "../../context/AuthContext"
import NotificationPopup from "../../components/popUp/notification-popup"
import { authService } from "../../services/authService"
import { useSearchParams } from "react-router-dom";




export default function LoginPage() {
    // láy token
    const [searchParams] = useSearchParams();
    const token = searchParams.get("token");

    // lưu accesstoken
    const { login } = useAuth();

    const [loginForm] = Form.useForm();
    const [forgotPasswordForm] = Form.useForm();

    const [resetPasswordForm] = Form.useForm();


    const [forgotPasswordVisible, setForgotPasswordVisible] = useState(false)
    const [messageApi, contextHolder] = message.useMessage()

    const [showPopup, setShowPopup] = useState(false)
    const [popupMessage, setPopupMessage] = useState('');
    const [popupSubMessage, setPopupSubMessage] = useState('');
    const [popupType, setPopupType] = useState<'success' | 'error'>('success');
    const [emailForReset, setEmailForReset] = useState("");
    const [resetModalVisible, setResetModalVisible] = useState(false);
    const [resetWithToken, setResetWithToken] = useState(false);



    useEffect(() => {
        if (token) {
            setResetWithToken(true); // cờ xác định đang reset bằng token
            setResetModalVisible(true);
        }
    }, [token]);


    const handleLogin = async (values: { email: string; password: string }) => {
        try {

            const res = await authService.login({
                userName: values.email,
                password: values.password,
            });

            // ✅ Trường hợp thành công
            if (res.success && res.data?.success && res.data.accessToken) {
                login(res.data.accessToken, res.data.refreshToken);

                setPopupType('success');
                setPopupMessage('Đăng nhập thành công!');
                setPopupSubMessage('Chào mừng bạn quay trở lại!');
            }
            // ❌ Trường hợp response trả về success false
            else {
                setPopupType('error');
                setPopupMessage('Đăng nhập thất bại!');
                setPopupSubMessage(res.data?.error || res.message || 'Thông tin không chính xác.');
            }
        } catch (err: any) {
            setPopupType('error');
            setPopupMessage('Đăng nhập thất bại!');
            setPopupSubMessage(
                err.response?.data?.message || err.response?.data?.errors?.[0] || 'Vui lòng thử lại sau.'
            );
        } finally {
            setShowPopup(true);
        }
    };

    const handleForgotPassword = async (values: { email: string }) => {
        try {
            const res = await authService.forgotPassword({ email: values.email });

            if (res.success) {
                messageApi.success("Mã OTP đã được gửi tới email của bạn.");
                setEmailForReset(values.email);
                setForgotPasswordVisible(false);
                setResetModalVisible(true); // 👉 mở thẳng modal chứa OTP + password
            } else {
                messageApi.error(res.message || res.errors?.[0] || "Không thể gửi mã OTP.");
            }
        } catch {
            messageApi.error("Đã xảy ra lỗi khi gửi yêu cầu.");
        }
    };


    const handleResetPassword = async (values: { otp: string; newPassword: string; confirmPassword: string }) => {
        try {
            let res;

            if (resetWithToken && token) {
                res = await authService.resetPassword({
                    email: emailForReset,
                    newPassword: values.newPassword,
                    token: token
                });
            } else {
                res = await authService.resetPassword({
                    email: emailForReset,
                    newPassword: values.newPassword,
                    otp: values.otp
                });
            }



            if (res.success) {
                messageApi.success("Mật khẩu đã được đặt lại!");
                setResetModalVisible(false);
                resetPasswordForm.resetFields();
            } else {
                messageApi.error("Đặt lại mật khẩu thất bại.");
            }
        } catch {
            messageApi.error("OTP or Token không chính xác");
        }
    };


    return (


        <div className="min-h-screen bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50 py-12 px-4 sm:px-6 lg:px-8">

            <div className="max-w-7xl mx-auto">
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                    <div className="flex min-h-screen flex-row ">
                        {contextHolder}

                        {/* Left side - Marketing content */}
                        <div className=" hidden md:flex flex-1 flex-col bg-gradient-to-br from-teal-500 to-cyan-600 p-8 text-white">
                            <div className="mb-8">
                                <Link to="/" className="flex items-center gap-2 text-2xl font-bold">
                                    <HomeOutlined className="text-2xl" />
                                    <span>Trọ Sinh Viên </span>
                                </Link>
                            </div>

                            <div className="my-auto">
                                <h1 className="text-4xl font-bold mb-6">Tìm phòng trọ phù hợp với bạn</h1>
                                <p className="text-lg mb-8">
                                    Đăng nhập ngay hôm nay để khám phá hàng ngàn phòng trọ chất lượng với giá cả hợp lý.
                                </p>

                                <ul className="space-y-4">
                                    <li className="flex items-start gap-3">
                                        <div className="bg-white/20 rounded-full p-1 mt-0.5">
                                            <CheckOutlined className="text-sm" />
                                        </div>
                                        <span>Tìm kiếm phòng trọ dễ dàng</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <div className="bg-white/20 rounded-full p-1 mt-0.5">
                                            <CheckOutlined className="text-sm" />
                                        </div>
                                        <span>Đặt lịch xem phòng trực tuyến</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <div className="bg-white/20 rounded-full p-1 mt-0.5">
                                            <CheckOutlined className="text-sm" />
                                        </div>
                                        <span>Thanh toán an toàn và bảo mật</span>
                                    </li>
                                </ul>
                            </div>

                            <div className="mt-auto">
                                <Link to="/about-us">
                                    <Button
                                        type="default"
                                        ghost
                                        className="hover:bg-white/20 border-white/20 text-white"
                                    >
                                        Về Chúng Tôi
                                    </Button>
                                </Link>
                            </div>

                        </div>

                        {/* Right side - Login form */}
                        <div className="flex-1 p-8 flex items-center justify-center">
                            <div className="w-full max-w-md">

                                <h1 className="text-3xl font-bold mb-2">Đăng Nhập</h1>
                                <p className="text-gray-500 mb-8">Đăng nhập để tiếp tục sử dụng dịch vụ</p>

                                <Form form={loginForm} layout="vertical" onFinish={handleLogin} requiredMark={false} className="space-y-4">
                                    <Form.Item
                                        label={
                                            <span>
                                                Email <span className="text-red-500">*</span>
                                            </span>
                                        }
                                        name="email"
                                        rules={[
                                            { required: true, message: "Vui lòng nhập email" },
                                            //  { type: "email", message: "Email không hợp lệ" },
                                        ]}
                                    >
                                        <Input
                                            prefix={<MailOutlined className="text-gray-400" />}
                                            placeholder="example@gmail.com"
                                            size="large"
                                            className="rounded-md"
                                        />
                                    </Form.Item>

                                    <Form.Item
                                        label={
                                            <div className="flex justify-between w-full">
                                                <span>
                                                    Mật Khẩu <span className="text-red-500">*</span>
                                                </span>
                                                <span
                                                    className="text-teal-600 cursor-pointer hover:underline"
                                                    onClick={() => setForgotPasswordVisible(true)}
                                                >
                                                    Quên mật khẩu?
                                                </span>
                                            </div>
                                        }
                                        name="password"
                                        rules={[{ required: true, message: "Vui lòng nhập mật khẩu" }]}
                                    >
                                        <Input.Password
                                            prefix={<LockOutlined className="text-gray-400" />}
                                            placeholder="Nhập mật khẩu"
                                            size="large"
                                            className="rounded-md"
                                            iconRender={(visible) => (visible ? <EyeOutlined /> : <EyeInvisibleOutlined />)}
                                        />
                                    </Form.Item>

                                    <Form.Item className="mt-6">
                                        <Button
                                            type="primary"
                                            htmlType="submit"
                                            size="large"
                                            block
                                            className="h-12 bg-teal-500 hover:bg-teal-600"
                                        >

                                            Đăng Nhập
                                        </Button>
                                    </Form.Item>
                                </Form>



                                <div className="mt-8 text-center">
                                    <p className="text-gray-500">
                                        Chưa có tài khoản?{" "}
                                        <Link to="/register" className="text-teal-600 hover:underline">
                                            Đăng ký ngay
                                        </Link>
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Forgot Password Modal */}
                        <Modal
                            title="Quên Mật Khẩu"
                            open={forgotPasswordVisible}
                            onCancel={() => setForgotPasswordVisible(false)}
                            footer={null}
                        >
                            <p className="text-gray-500 mb-4">Nhập email của bạn để nhận liên kết đặt lại mật khẩu</p>

                            <Form form={forgotPasswordForm} layout="vertical" onFinish={handleForgotPassword} requiredMark={false}>
                                <Form.Item
                                    name="email"
                                    rules={[
                                        { required: true, message: "Vui lòng nhập email" },
                                        { type: "email", message: "Email không hợp lệ" },
                                    ]}
                                >
                                    <Input prefix={<MailOutlined className="text-gray-400" />} placeholder="example@gmail.com" size="large" />
                                </Form.Item>

                                <div className="flex justify-end gap-2 mt-4">
                                    <Button onClick={() => setForgotPasswordVisible(false)}>Hủy</Button>
                                    <Button type="primary" htmlType="submit" className="bg-teal-500 hover:bg-teal-600">
                                        Gửi
                                    </Button>
                                </div>
                            </Form>
                        </Modal>





                        {/*  Modal đặt lại mật khẩu mới */}
                        <Modal
                            title="Đặt lại mật khẩu"
                            open={resetModalVisible}
                            onCancel={() => setResetModalVisible(false)}
                            footer={null}
                        >
                            <Form
                                form={resetPasswordForm}
                                layout="vertical"
                                onFinish={handleResetPassword}
                                requiredMark={false}
                            >
                                {/* Trường OTP */}
                                {!resetWithToken && (
                                    <Form.Item
                                        name="otp"
                                        label="Mã OTP"
                                        rules={[
                                            { required: true, message: "Vui lòng nhập mã OTP đã nhận" },
                                            { pattern: /^[0-9]{6,}$/, message: "OTP phải là số và có ít nhất 6 chữ số" }
                                        ]}
                                    >
                                        <Input placeholder="Nhập mã OTP" size="large" maxLength={6}
                                            prefix={<LockOutlined className="text-gray-400" />} />
                                    </Form.Item>
                                )}

                                {/* Mật khẩu mới */}
                                <Form.Item
                                    name="newPassword"
                                    label="Mật khẩu mới"
                                    rules={[
                                        { required: true, message: "Vui lòng nhập mật khẩu mới" },
                                        { min: 6, message: "Mật khẩu phải có ít nhất 6 ký tự" },
                                        {
                                            pattern: /[^A-Za-z0-9]/,
                                            message: "Mật khẩu phải chứa ít nhất 1 ký tự đặc biệt"
                                        }
                                    ]}
                                >
                                    <Input.Password
                                        placeholder="Nhập mật khẩu mới"
                                        size="large"
                                        prefix={<LockOutlined className="text-gray-400" />}
                                    />
                                </Form.Item>

                                {/* Xác nhận mật khẩu */}
                                <Form.Item
                                    name="confirmPassword"
                                    label="Xác nhận mật khẩu"
                                    dependencies={['newPassword']}
                                    rules={[
                                        { required: true, message: "Vui lòng xác nhận mật khẩu" },
                                        ({ getFieldValue }) => ({
                                            validator(_, value) {
                                                if (!value || getFieldValue('newPassword') === value) {
                                                    return Promise.resolve();
                                                }
                                                return Promise.reject(new Error("Mật khẩu không khớp"));
                                            },
                                        }),
                                    ]}
                                >
                                    <Input.Password
                                        placeholder="Nhập lại mật khẩu"
                                        size="large"
                                        prefix={<LockOutlined className="text-gray-400" />}
                                    />
                                </Form.Item>

                                <div className="flex justify-end gap-2 mt-4">
                                    <Button onClick={() => setResetModalVisible(false)}>Hủy</Button>
                                    <Button
                                        type="primary"
                                        htmlType="submit"
                                        className="bg-teal-500 hover:bg-teal-600"
                                    >
                                        Đổi mật khẩu
                                    </Button>
                                </div>
                            </Form>
                        </Modal>



                        {showPopup && (
                            <NotificationPopup
                                type={popupType}
                                message={popupMessage}
                                subMessage={popupSubMessage}
                                duration={3000}
                                onClose={() => setShowPopup(false)}
                            />
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
