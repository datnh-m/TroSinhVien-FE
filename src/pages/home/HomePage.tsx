import { useLocation, useNavigate } from 'react-router-dom';
import { useState, useEffect } from "react"
import { Button, Row, Col, Card, Typography, Tag, Rate, Badge, Divider, Carousel } from "antd"
import {
    EnvironmentOutlined,
    HeartOutlined,
    HeartFilled,
} from "@ant-design/icons"
import { Building, Users, Award } from 'lucide-react';
import NotificationPopup from '../../components/popUp/notification-popup';
import PackageSubscription from '../package-subscription/PackageSubscription';
import type { RoomDetail } from '../../types/room';
import { RoomService } from '../../services/roomService';
import { formatService } from '../../services/formatService';


const { Title, Text } = Typography


// Banner images
const bannerImages = [
    "/banner/baner1.jpg",
    "/banner/baner2.jpg",
    "/banner/baner3.jpg",
];



// Sample data
const rooms = [
    {
        id: 1,
        title: "Phòng trọ cao cấp gần ĐH Bách Khoa",
        address: "123 Đường Lý Thường Kiệt, Quận 10, TP.HCM",
        price: "3.500.000",
        area: "25m²",
        images: ["/image/1.jpg"],
        rating: 4.8,
        reviews: 24,
        amenities: ["Wifi", "Điều hòa", "Máy giặt", "Bếp"],
        isLiked: false,
        landlord: "Chị Mai",
        available: true,
    },
    {
        id: 2,
        title: "Căn hộ mini đầy đủ tiện nghi",
        address: "456 Đường Nguyễn Văn Cừ, Quận 5, TP.HCM",
        price: "4.200.000",
        area: "30m²",
        images: ["/image/2.jpg"],
        rating: 4.6,
        reviews: 18,
        amenities: ["Wifi", "Điều hòa", "Thang máy", "Bảo vệ"],
        isLiked: true,
        landlord: "Anh Tuấn",
        available: true,
    },
    {
        id: 3,
        title: "Phòng trọ sinh viên giá rẻ",
        address: "789 Đường Võ Văn Tần, Quận 3, TP.HCM",
        price: "2.800.000",
        area: "20m²",
        images: ["/image/1.jpg"],
        rating: 4.2,
        reviews: 35,
        amenities: ["Wifi", "Tủ lạnh", "Giường"],
        isLiked: false,
        landlord: "Cô Hoa",
        available: false,
    },
]




// Update the RoomDetail type to include color property
interface ExtendedRoomDetail extends RoomDetail {
    color?: string;
}

const HomePage = () => {
    const location = useLocation();

    const [showPopup, setShowPopup] = useState(false);

    const [popupType, setPopupType] = useState<"success" | "error" | undefined>(undefined);

    const [popupMessage, setPopupMessage] = useState('');

    const [roomList, setRoomList] = useState<ExtendedRoomDetail[]>([]);

    const navigate = useNavigate();


    const [likedRooms, setLikedRooms] = useState(new Set([2]))


    const handleRoomClick = (roomId: number) => {
        navigate(`/list-room/${roomId}`);
    }

    useEffect(() => {
        const fetchRooms = async () => {
            try {
                const data = await RoomService.searchRooms({
                    pageNumber: 1,
                    pageSize: 3,
                });
                setRoomList(data.items);

            } catch (error) {
                console.error("Error fetching rooms:", error);
                setPopupType("error");
                setPopupMessage("Không thể tải danh sách phòng trọ");
                setShowPopup(true);
            }
        }
        fetchRooms();
    }, []);

    useEffect(() => {
        if (location.state?.scrollToPackages) {
            setTimeout(() => {
                const packagesSection = document.getElementById('package-subscription');
                if (packagesSection) {
                    packagesSection.scrollIntoView({ behavior: 'smooth' });
                }
            }, 100);
            window.history.replaceState({}, document.title);
        }
    }, [location.state]);




    const toggleLike = (roomId: number) => {
        const newLikedRooms = new Set(likedRooms)
        if (newLikedRooms.has(roomId)) {
            newLikedRooms.delete(roomId)
        } else {
            newLikedRooms.add(roomId)
        }
        setLikedRooms(newLikedRooms)
    }

    return (
        <div className="min-h-screen bg-gray-50">

            {/* Header */}
            {/* Banner Carousel */}
            <Carousel autoplay className="">
                {bannerImages.map((image, index) => (
                    <div key={index}>
                        <div className="h-[200px] md:h-[350px] lg:h-[500px] relative">
                            <img
                                src={image}
                                alt={`Banner ${index + 1}`}
                                className="w-full h-full object-cover"
                            />
                            {/* <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                                <div className="text-white text-center">
                                    <h1 className="text-2xl md:text-4xl font-bold mb-4">
                                        Tìm phòng trọ phù hợp với bạn
                                    </h1>
                                    <p className="text-lg md:text-xl mb-6">
                                        Đăng nhập ngay hôm nay để khám phá hàng ngàn phòng trọ
                                        chất lượng với giá cả hợp lý.
                                    </p>
                                </div>
                            </div> */}


                        </div>
                    </div>
                ))}
            </Carousel>

            {/* Hero Section */}
            <div className="text-white  bg-[#ffff]">
                <div className="mx-auto px-4 text-center">

                    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50">
                        {/* Mission Section */}
                        <section className="py-16 bg-white">
                            <div className="container mx-auto px-4">
                                <div className="max-w-3xl mx-auto text-center mb-16">
                                    <h2 className="text-3xl font-bold mb-6 text-gray-900">Sứ Mệnh Của Chúng Tôi</h2>
                                    <p className="text-lg text-gray-600">
                                        Chúng tôi cam kết mang đến trải nghiệm tìm kiếm và thuê phòng trọ đơn giản, an toàn và hiệu quả. Trọ Sinh Viên
                                        ra đời với mục tiêu giải quyết những khó khăn trong việc tìm kiếm chỗ ở phù hợp và kết nối người thuê với
                                        chủ nhà một cách nhanh chóng.
                                    </p>
                                </div>

                                <div className="grid md:grid-cols-3 gap-8">
                                    <div className="bg-teal-50 rounded-xl p-8 text-center">
                                        <div className="bg-teal-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                                            <Building className="h-8 w-8 text-teal-600" />
                                        </div>
                                        <h3 className="text-xl font-semibold mb-4 text-gray-900">Đa dạng lựa chọn</h3>
                                        <p className="text-gray-600">
                                            Hàng ngàn phòng trọ, căn hộ với đầy đủ thông tin và hình ảnh thực tế giúp bạn dễ dàng so sánh và lựa
                                            chọn.
                                        </p>
                                    </div>

                                    <div className="bg-cyan-50 rounded-xl p-8 text-center">
                                        <div className="bg-cyan-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                                            <Users className="h-8 w-8 text-cyan-600" />
                                        </div>
                                        <h3 className="text-xl font-semibold mb-4 text-gray-900">Kết nối tin cậy</h3>
                                        <p className="text-gray-600">
                                            Chúng tôi xác thực thông tin chủ nhà và người thuê, đảm bảo mọi giao dịch đều minh bạch và an toàn.
                                        </p>
                                    </div>

                                    <div className="bg-teal-50 rounded-xl p-8 text-center">
                                        <div className="bg-teal-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                                            <Award className="h-8 w-8 text-teal-600" />
                                        </div>
                                        <h3 className="text-xl font-semibold mb-4 text-gray-900">Dịch vụ chất lượng</h3>
                                        <p className="text-gray-600">
                                            Hỗ trợ 24/7, quy trình đặt phòng đơn giản và các công cụ quản lý hiệu quả cho cả người thuê và chủ nhà.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Story Section */}
                        <section className="py-16 bg-white">
                            <div className="container mx-auto px-4">
                                <div className="flex flex-col md:flex-row items-center gap-12">
                                    <div className="md:w-1/2">
                                        <img
                                            src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80"
                                            alt="Câu chuyện của RentEasy"
                                            className="rounded-xl shadow-lg w-full h-auto object-cover"
                                        />
                                    </div>
                                    <div className="md:w-1/2 text-left">
                                        <h2 className="text-3xl font-bold mb-6 text-gray-900">Câu Chuyện Của Chúng Tôi</h2>
                                        <p className="text-lg text-gray-600 mb-6">
                                            Trọ Sinh Viên được thành lập vào đầu năm 2025 bởi một nhóm sinh viên từng gặp khó khăn trong việc tìm kiếm phòng
                                            trọ. Chúng tôi hiểu rõ những thách thức mà người thuê phòng phải đối mặt: thông tin không chính xác, giá
                                            cả không minh bạch, và quá trình đặt phòng phức tạp.
                                        </p>
                                        <p className="text-lg text-gray-600">
                                            Hiện tại, Trọ Sinh Viên đã trở thành nền tảng kết nối hàng nghìn chủ nhà và người thuê mỗi tháng,
                                            với hơn 50,000 giao dịch thành công. Chúng tôi tự hào mang đến giải pháp toàn diện cho thị trường cho
                                            thuê phòng trọ tại Việt Nam.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </section>

                    </div>


                </div>
            </div>

            <div id="package-subscription">
                <PackageSubscription />
            </div>



            {/* Room List */}
            <div className=' bg-[#ffff] text-white  py-3'>
                <div className="max-w-7xl mx-auto px-4 ">
                    <div className="relative mb-6 text-center ">

                        <h2 className="text-3xl font-bold mb-6 text-gray-900 text-center"> Phòng trọ nổi bật</h2>

                        <div className="flex items-center justify-between">
                            <Text className="text-gray-500">{rooms.length} kết quả</Text>
                        </div>
                    </div>


                    <Row gutter={[24, 24]}>
                        {roomList.map((room) => (
                            <Col xs={24} sm={12} lg={8} key={room.roomId}>
                                <Card

                                    hoverable
                                    className="rounded-lg overflow-hidden shadow-sm border border-gray-200 hover:shadow-lg transition-shadow"
                                    cover={
                                        <div className="relative">
                                            <img
                                                alt={formatService.capitalizeWords(room.title)}
                                                src={room.roomImages.find((image) => !image.isMain)?.imageUrl || "/placeholder.svg"}
                                                className="h-48 w-full object-cover"
                                            />
                                            <div className="absolute top-3 right-3">
                                                <Button
                                                    type="text"
                                                    shape="circle"
                                                    icon={
                                                        likedRooms.has(room.roomId) ? (
                                                            <HeartFilled style={{ color: "#ef4444" }} />
                                                        ) : (
                                                            <HeartOutlined style={{ color: "white" }} />
                                                        )
                                                    }
                                                    className="bg-black bg-opacity-20 border-0"
                                                    onClick={(e) => {
                                                        e.stopPropagation()
                                                        toggleLike(room.roomId)
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    }
                                    onClick={() => handleRoomClick(room.roomId)}

                                >
                                    <div className="space-y-3">
                                        <Title level={4} className="!mb-0 line-clamp-2">
                                            {formatService.capitalizeWords(room.title)}
                                        </Title>

                                        <div className="flex items-center text-gray-500">
                                            <EnvironmentOutlined className="mr-1" />
                                            <Text className="text-sm line-clamp-1">{formatService.capitalizeWords(room.address)}, {formatService.capitalizeWords(room.ward.name)}, {formatService.capitalizeWords(room.ward.district.name)}, {formatService.capitalizeWords(room.ward.district.province.name)}</Text>
                                        </div>

                                        <div className="flex items-center justify-between">
                                            <div>
                                                <Text strong className="text-lg" style={{ color: "#20B2AA" }}>
                                                    {formatService.formatPrice(room.price)}
                                                </Text>
                                            </div>
                                            <Badge
                                                count={
                                                    <span>
                                                        {room.area}
                                                        <span className="ml-1">m<sup>2</sup></span>
                                                    </span>
                                                }
                                                style={{ backgroundColor: "#f3f4f6", color: "#6b7280" }}
                                            />
                                        </div>

                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center space-x-1">
                                                <Rate disabled defaultValue={5} />
                                                <Text className="text-sm text-gray-500">(11)</Text>
                                            </div>
                                            <Text className="text-sm text-gray-500">Chủ: {formatService.capitalizeWords(room.owner.name)}</Text>
                                        </div>

                                        <Divider className="!my-2" />

                                        <div className="flex flex-wrap gap-1">
                                            {room.roomAmenities.slice(0, 3).map((amenity, index) => (
                                                <Tag key={index} className="text-xs rounded">
                                                    {formatService.capitalizeWords(amenity.name)}
                                                </Tag>
                                            ))}
                                            {room.roomAmenities.length > 3 && <Tag className="text-xs rounded">+{room.roomAmenities.length - 3}</Tag>}
                                        </div>
                                    </div>
                                </Card>
                            </Col>
                        ))}
                    </Row>

                    {/* Load More */}
                    <div className="text-center mt-8">
                        <Button size="large" href="/list-room">
                            Xem thêm phòng trọ
                        </Button>
                    </div>
                </div>
            </div>


            {
                showPopup && (
                    <NotificationPopup
                        type={popupType}
                        message={popupMessage}
                        duration={3000}
                        onClose={() => setShowPopup(false)}
                    />
                )
            }
        </div >
    )
}

export default HomePage
