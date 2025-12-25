import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button, Dropdown, Avatar, } from "antd";
import {
    UserOutlined,
    CloseOutlined,
    MenuOutlined,
    HomeOutlined,
    MessageOutlined,
    HistoryOutlined,
} from "@ant-design/icons";
import { useAuth } from "../../context/AuthContext";
import logo from '../../assets/image/logo_exefe.jpg';
import { UserService } from "../../services/userService";
import type { UserProfile } from "../../types/UserInfo";

const HeaderGuest: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [userInfo, setUserInfo] = useState<UserProfile | null>(null);
    const { isLoggedIn, user, logout } = useAuth();
    const navigate = useNavigate();

    const showLoginModal = () => (window.location.href = "/login");
    const showRegisterModal = () => (window.location.href = "/register");
    const handlePackagesClick = () => {
        navigate("/", { state: { scrollToPackages: true } });
    };


    // const userMenuItems = [
    //     {
    //         key: 'profile',
    //         label: <Link to="/profile">Thông tin cá nhân</Link>,
    //         icon: <UserOutlined />
    //     },
    //     {
    //         key: 'payment-history',
    //         label: <Link to="/payment-history">Lịch sử thanh toán</Link>,
    //         icon: <HistoryOutlined />
    //     },
    //     {
    //         key: 'room-management',
    //         label: <Link to="/room-management">Quản lý phòng trọ</Link>,
    //         icon: <HistoryOutlined />
    //     },
    //     {
    //         key: 'logout',
    //         label: <span onClick={logout}>Đăng xuất</span>,
    //         icon: <CloseOutlined />
    //     }
    // ];

    useEffect(() => {
        if (isLoggedIn && user) {
            UserService.getCurrentUser().then((userData: UserProfile) => {
                setUserInfo(userData);
            });
        }
    }, [isLoggedIn, user]);

    // const userMenuItems = [
    //     {
    //         key: 'profile',
    //         label: <Link to="/profile">Thông tin cá nhân</Link>,
    //         icon: <UserOutlined />
    //     },
    //     {
    //         key: 'payment-history',
    //         label: <Link to="/payment-history">Lịch sử thanh toán</Link>,
    //         icon: <HistoryOutlined />
    //     },
    //     {
    //         key: 'logout',
    //         label: <span onClick={logout}>Đăng xuất</span>,
    //         icon: <CloseOutlined />
    //     }
    // ];

    const navLinks = (
        <>
            <Link to="/" className="hover:text-gray-200 py-2">
                Trang chủ
            </Link>
            <Link to="/list-room" className="hover:text-gray-200 py-2">
                Phòng trọ
            </Link>
            <Link to="/blog" className="hover:text-gray-200 py-2">
                Kinh nghiệm thuê trọ
            </Link>

            <a
                onClick={handlePackagesClick}
                className="hover:text-gray-200 py-2 cursor-pointer"
            >
                Gói dịch vụ
            </a>
        </>
    );



    const userMenuItems = [
        {
            key: "1",
            label: <Link to="/profile">Trang cá nhân</Link>,
            icon: <UserOutlined />
        },
        ...(user?.role === "Chủ trọ"
            ? [
                {
                    key: "manage",
                    label: <Link to="/room-management">Quản lý</Link>,
                    icon: <HomeOutlined />
                }
            ]
            : []),
        ...(user?.fullname === "Chăm Sóc Khách Hàng"
            ? [
                {
                    key: "chat",
                    label: <Link to="/support-chat">Chat Box</Link>,
                    icon: <MessageOutlined />
                }
            ]
            : []),
        {
            key: 'payment-history',
            label: <Link to="/payment-history">Lịch sử thanh toán</Link>,
            icon: <HistoryOutlined />
        },
        {
            key: "2",
            label: "Đăng xuất",
            icon: <CloseOutlined />,
            onClick: logout
        }
    ];


    return (
        <>
            <header className="bg-[#257e7e] text-white shadow-md">
                <div className="container mx-auto px-4 flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2">
                        <img src={logo} alt="Logo" className="h-8 w-8 object-contain rounded-full" />
                        <span className="font-bold text-white text-xl sm:inline">Trọ Sinh Viên </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden font-normal text-white md:flex gap-6 items-center">
                        {navLinks}
                    </nav>

                    {/* Auth - Desktop */}
                    <div className="hidden md:flex items-center gap-4">
                        {isLoggedIn ? (
                            <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
                                <div className="flex items-center gap-1 cursor-pointer">

                                    <Avatar size="small" src={userInfo?.avtImage} />

                                    <span className="hidden sm:inline">
                                        {userInfo?.fullName}
                                    </span>

                                </div>
                            </Dropdown>
                        ) : (
                            <>
                                <Button
                                    type="text"
                                    className="font-bold text-white hover:bg-gray-100"
                                    onClick={showLoginModal}
                                >
                                    Đăng nhập
                                </Button>
                                <Button
                                    className="font-bold bg-white text-black hover:bg-blue-500"
                                    onClick={showRegisterModal}
                                >
                                    Đăng ký
                                </Button>
                            </>
                        )}
                    </div>

                    {/* Mobile menu button */}
                    <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                        {isMenuOpen ? <CloseOutlined className="text-xl" /> : <MenuOutlined className="text-xl" />}
                    </button>
                </div>

                {/* Mobile Navigation */}
                {isMenuOpen && (
                    <div className="md:hidden py-4 border-t border-[#0ea192]">
                        <nav className="flex flex-col gap-4">
                            {navLinks}
                            {isLoggedIn ? (

                                <div className="flex flex-col gap-2">
                                    <Link
                                        to="/profile"
                                        className="px-4 py-2 text-white hover:bg-[#0ea192]"
                                        onClick={() => setIsMenuOpen(false)}
                                    >
                                        Thông tin cá nhân
                                    </Link>
                                    <Link
                                        to="/payment-history"
                                        className="px-4 py-2 text-white hover:bg-[#0ea192]"
                                        onClick={() => setIsMenuOpen(false)}
                                    >
                                        Lịch sử thanh toán
                                    </Link>
                                    <Link
                                        to="/room-management"
                                        className="px-4 py-2 text-white hover:bg-[#0ea192]"
                                        onClick={() => setIsMenuOpen(false)}
                                    >
                                        Quản lý phòng trọ
                                    </Link>
                                    <button
                                        onClick={() => {
                                            logout();
                                            setIsMenuOpen(false);
                                        }}
                                        className="px-4 py-2 text-white hover:bg-[#0ea192] text-left"
                                    >
                                        Đăng xuất
                                    </button>
                                </div>


                                // <div className="flex flex-col gap-2">
                                //     <Link
                                //         to="/profile"
                                //         className="px-4 py-2 text-white hover:bg-[#0ea192]"
                                //     >
                                //         Thông tin cá nhân
                                //     </Link>
                                //     <Link
                                //         to="/payment-history"
                                //         className="px-4 py-2 text-white hover:bg-[#0ea192]"
                                //     >
                                //         Lịch sử thanh toán
                                //     </Link>
                                //     <button
                                //         onClick={logout}
                                //         className="px-4 py-2 text-white hover:bg-[#0ea192] text-left"
                                //     >
                                //         Đăng xuất
                                //     </button>
                                // </div>



                            ) : (
                                <div className="flex flex-col gap-2 pt-2">
                                    <Button
                                        type="text"
                                        className="text-white w-full hover:bg-[#0ea192]"
                                        onClick={() => {
                                            showLoginModal();
                                            setIsMenuOpen(false);
                                        }}
                                    >
                                        Đăng nhập
                                    </Button>
                                    <Button
                                        className="bg-white text-[#15b9aa] w-full hover:bg-gray-100"
                                        onClick={() => {
                                            showRegisterModal();
                                            setIsMenuOpen(false);
                                        }}
                                    >
                                        Đăng ký
                                    </Button>
                                </div>
                            )}
                        </nav>
                    </div>
                )}
            </header>
        </>
    );
};

export default HeaderGuest;
