import React from "react";
import { Link } from "react-router-dom";
import {
    HomeOutlined,
    PhoneOutlined,
    MailOutlined,
    FacebookOutlined,
    YoutubeOutlined,
    InstagramOutlined,
} from "@ant-design/icons";
import logo from '../../assets/image/logo_exefe.jpg';
const Footer: React.FC = () => {
    return (
        <footer className="bg-gray-200 pt-10 pb-6">
            <div className="container  mx-auto px-4">
                <div className="hidden md:grid-cols-2 lg:flex justify-around ">
                    <div>
                        <Link to="/" className="flex items-center gap-2 mb-4">

                            <img src={logo} alt="Logo" className="h-8 w-8 object-contain rounded-full" />
                            <span className="font-bold text-xl">Trọ Sinh Viên </span>
                        </Link>

                        <p className="text-gray-600 mb-4">
                            Nền tảng kết nối cho thuê phòng trọ, căn hộ
                        </p>
                        <div className="flex gap-4">
                            <a
                                href="#"
                                className="text-[#15b9aa] text-xl hover:text-[#0ea192]"
                            >
                                <FacebookOutlined />
                            </a>
                            <a
                                href="#"
                                className="text-[#15b9aa] text-xl hover:text-[#0ea192]"
                            >
                                <YoutubeOutlined />
                            </a>
                            <a
                                href="#"
                                className="text-[#15b9aa] text-xl hover:text-[#0ea192]"
                            >
                                <InstagramOutlined />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h3 className="font-semibold text-lg mb-4">Dành cho người thuê</h3>
                        <ul className="space-y-2">
                            <li>
                                <Link
                                    to="/"
                                    className="text-gray-600 hover:text-[#15b9aa]"
                                >
                                    Tìm phòng trọ
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/"
                                    className="text-gray-600 hover:text-[#15b9aa]"
                                >
                                    Hướng dẫn thuê phòng
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/"
                                    className="text-gray-600 hover:text-[#15b9aa]"
                                >
                                    Cách thanh toán
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/"
                                    className="text-gray-600 hover:text-[#15b9aa]"
                                >
                                    Câu hỏi thường gặp
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold text-lg mb-4">Dành cho chủ nhà</h3>
                        <ul className="space-y-2">
                            <li>
                                <Link
                                    to="/"
                                    className="text-gray-600 hover:text-[#15b9aa]"
                                >
                                    Đăng tin cho thuê
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/"
                                    className="text-gray-600 hover:text-[#15b9aa]"
                                >
                                    Hướng dẫn đăng tin
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/"
                                    className="text-gray-600 hover:text-[#15b9aa]"
                                >
                                    Bảng giá dịch vụ
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/"
                                    className="text-gray-600 hover:text-[#15b9aa]"
                                >
                                    Mẹo cho chủ nhà
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold text-lg mb-4">Liên hệ</h3>
                        <ul className="space-y-2">
                            <li className="flex items-start gap-2">
                                <HomeOutlined className="text-[#15b9aa] mt-1" />
                                <span className="text-gray-600">

                                    Thạch Hòa, Thạch Thất, TP. Hà Nội
                                </span>
                            </li>
                            <li className="flex items-center gap-2">
                                <PhoneOutlined className="text-[#15b9aa]" />
                                <a

                                    className="text-gray-600 hover:text-[#15b9aa]"
                                >
                                    090 123 4567
                                </a>
                            </li>
                            <li className="flex items-center gap-2">
                                <MailOutlined className="text-[#15b9aa]" />
                                <a

                                    className="text-gray-600 hover:text-[#15b9aa]"
                                >
                                    chamsockhachhang@trosinhvienuytin.me
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
