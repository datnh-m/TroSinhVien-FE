import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
    Row,
    Col,
    Carousel,
    Tabs,
    Descriptions,
    Divider,
    Button,
    Rate,
    Modal,
    Form,
    Input,
    message,
    Spin,
    Badge,

} from "antd";
import {
    HeartOutlined,
    HeartFilled,
    EnvironmentOutlined,
    PhoneOutlined,
    CheckCircleOutlined,
    HomeOutlined,
    DollarOutlined,
    UserOutlined,
    ExpandOutlined,
    CalendarOutlined,
    MailOutlined,
    ArrowLeftOutlined,
    ClockCircleOutlined
} from "@ant-design/icons";

import type { TabsProps } from "antd";
import { RoomService } from "../../services/roomService";
import type { RoomDetail, RoomType } from "../../types/room";
import MapWithDirection from "../google-map/MapWithDirection";
import { formatService } from "../../services/formatService";
import { ReactPhotoSphereViewer } from "react-photo-sphere-viewer";
import type { UserProfile } from "../../types/UserInfo";
import { UserService } from "../../services/userService";
import ChatBoxUser from "../chat-box/chat-box-user";

const { TextArea } = Input;

const RentalDetail: React.FC = () => {
    const { roomId } = useParams<{ roomId: string }>();
    const [rental, setRental] = useState<RoomDetail>();
    const [loading, setLoading] = useState(true);
    const [isSaved, setIsSaved] = useState(false);
    const [isContactModalOpen, setIsContactModalOpen] = useState(false);
    const [contactForm] = Form.useForm();
    const [messageApi, contextHolder] = message.useMessage();
    const [roomType, setRoomType] = useState<RoomType>();
    const [user, setUser] = useState<UserProfile>(); // Giả sử bạn có thông tin người dùng từ context hoặc props
    const [seller, setSeller] = useState<UserProfile>(); // Chủ trọ

    useEffect(() => {
        // Lấy user hiện tại
        UserService.getCurrentUser()
            .then(setUser)
            .catch(() => setUser(undefined));
        // Lấy seller mặc định là "datnh"
        UserService.getUserByUsername("sale")
            .then(setSeller)
            .catch(() => setSeller(undefined));
    }, []);


    // State để xác định ảnh đang xem lớn (có thể là 360 hoặc thường)
    const [mainImg, setMainImg] = useState(
        rental?.roomImages?.length ? rental.roomImages[0] : { imageUrl: "/default-room.jpg", isMain: false }
    );

    // Khi rental thay đổi, reset mainImg về ảnh đầu tiên
    useEffect(() => {
        if (rental?.roomImages?.length) {
            setMainImg(rental.roomImages[0]);
        } else {
            setMainImg({ imageUrl: "/default-room.jpg", isMain: false });
        }
    }, [rental]);


    useEffect(() => {
        setLoading(true);
        if (roomId) {
            RoomService.getRoomById(roomId)
                .then(async (data) => {
                    // Lấy thông tin loại phòng
                    if (data.roomTypeId) {
                        try {
                            const roomTypeData = await RoomService.getRoomTypesById(data.roomTypeId);
                            console.log("Thông tin phòng:", roomTypeData);
                            if (roomTypeData && roomTypeData.name) {
                                setRoomType(roomTypeData);
                            }
                        } catch (err) {
                            console.error("Không tìm thấy roomType:", err);
                        }
                    }
                    setRental(data);
                    window.scrollTo(0, 0);
                })
                .catch((error) => {
                    console.error("Không tìm thấy phòng:", error);
                })
                .finally(() => setLoading(false));
        }
    }, [roomId]);



    const toggleSave = () => {
        const next = !isSaved;
        setIsSaved(next);
        messageApi.success(
            next ? "Đã lưu phòng trọ này" : "Đã xóa khỏi danh sách lưu"
        );
    };


    const showContactModal = () => {
        setIsContactModalOpen(true);
    };

    const handleContactSubmit = () => {
        contactForm.validateFields().then(() => {
            messageApi.success("Tin nhắn của bạn đã được gửi tới chủ trọ");
            setIsContactModalOpen(false);
            contactForm.resetFields();
        });
    };

    const handleContactCancel = () => {
        setIsContactModalOpen(false);
        contactForm.resetFields();
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
                <div className="container mx-auto px-4 py-16 flex justify-center items-center">
                    <Spin size="large" spinning={loading} tip="Đang tải thông tin phòng trọ...">
                        <div className="h-32 w-full" />
                    </Spin>
                </div>
            </div>
        );
    }

    if (!rental) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
                <div className="container mx-auto px-4 py-16 text-center">
                    <div className="max-w-md mx-auto">
                        <div className="text-6xl mb-4">🏠</div>
                        <h1 className="text-2xl font-bold mb-4 text-gray-800">Không tìm thấy phòng trọ</h1>
                        <p className="mb-6 text-gray-600">
                            Phòng trọ bạn đang tìm kiếm không tồn tại hoặc đã bị xóa.
                        </p>
                        <Link to="/list-room">
                            <Button className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 border-0 rounded-xl">
                                <ArrowLeftOutlined /> Quay lại tìm kiếm
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        );
    }


    const tabItems: TabsProps['items'] = [
        {
            key: "1",
            label: "📝 Mô tả chi tiết",
            children: (
                <div className="whitespace-pre-line text-gray-700 leading-relaxed">
                    {(rental.description || "Không có mô tả chi tiết.")}
                </div>
            ),
        },
        {
            key: "2",
            label: "🏠 Tiện nghi",
            children: (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {rental.roomAmenities && rental.roomAmenities.length > 0 ? rental.roomAmenities.map((amenity, index) => (
                        <div
                            key={index}
                            className="flex items-center gap-2 p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-100"
                        >
                            <CheckCircleOutlined className="text-green-500 text-lg" />
                            <span className="text-gray-700 font-medium">{formatService.capitalizeWords(amenity.name)}</span>
                        </div>
                    )) : <span className="text-gray-500">Không có thông tin tiện nghi</span>}
                </div>
            ),
        },
        {
            key: "3",
            label: "ℹ️ Thông tin khác",
            children: (
                <Descriptions bordered column={{ xs: 1, sm: 2 }} className="bg-gray-50 rounded-xl">
                    <Descriptions.Item label="📅 Ngày đăng">
                        {formatService.formatDate(rental.createdAt)}
                    </Descriptions.Item>
                    <Descriptions.Item label="🔄 Cập nhật">
                        {formatService.formatDate(rental.updatedAt)}
                    </Descriptions.Item>
                    <Descriptions.Item label="🏷️ Mã phòng">{rental.roomId}</Descriptions.Item>
                    {1 ? (
                        <Descriptions.Item label="⭐ Đánh giá">
                            <div className="flex items-center gap-2">
                                <Rate
                                    disabled
                                    defaultValue={5}
                                    className="text-yellow-500"
                                    style={{ fontSize: "16px" }}
                                />
                                <span className="font-medium">({5} đánh giá)</span>
                            </div>
                        </Descriptions.Item>
                    ) : null}
                </Descriptions>
            ),
        },
    ];

    return (
        <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-50 to-blue-50">
            {contextHolder} {/* Quan trọng! */}

            {/* Chat Box */}

            {user && seller && <ChatBoxUser user={user} seller={seller} />}

            <header className="container mx-auto px-4 pt-6 pb-2 flex items-center">
                <Link to="/list-room" className="mr-4">
                    <Button
                        icon={<ArrowLeftOutlined />}
                        className="border-gray-300 text-gray-600 rounded-xl px-4 py-2 flex items-center"
                        type="default"
                    >
                        Quay lại danh sách
                    </Button>
                </Link>
            </header>
            <main className="flex-grow container mx-auto px-4 py-6">



                <Row gutter={[24, 24]}>
                    <Col xs={24} lg={16}>

                        <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-6">
                            {/* Ảnh lớn phía trên, nếu là 360 thì có navbar thao tác */}
                            <div className="relative h-[300px] md:h-[400px] lg:h-[500px] w-full mb-2 flex flex-col">
                                <Carousel
                                    dots
                                    autoplay
                                    autoplaySpeed={3000}
                                    afterChange={index => {
                                        // Khi chuyển slide, cập nhật mainImg theo ảnh đang hiển thị
                                        const imgs = rental.roomImages && rental.roomImages.length > 0
                                            ? rental.roomImages
                                            : [{ imageUrl: "/default-room.jpg", isMain: false }];
                                        setMainImg(imgs[index]);
                                    }}
                                >
                                    {(rental.roomImages && rental.roomImages.length > 0
                                        ? rental.roomImages
                                        : [{ imageUrl: "/default-room.jpg", isMain: false }]
                                    ).map((img, index) => (
                                        <div key={index} className="h-[300px] md:h-[400px] lg:h-[500px] w-full flex items-center justify-center relative">
                                            {img.isMain ? (
                                                <>
                                                    <div className="flex-1 min-h-0 h-full w-full">
                                                        <ReactPhotoSphereViewer
                                                            // /public/image/sphere.jpg
                                                            src={img.imageUrl}
                                                            height="100%"
                                                            width="100%"
                                                        />
                                                    </div>
                                                </>

                                            ) : (
                                                <img
                                                    src={img.imageUrl}
                                                    alt={`${rental.title || "Phòng trọ"} - Ảnh`}
                                                    className="w-full h-full object-cover"
                                                    style={{ objectPosition: "center" }}
                                                />
                                            )}
                                        </div>
                                    ))}
                                </Carousel>
                            </div>
                            {/* Thumbnail Preview - chỉ hiển thị tối đa 5 ảnh */}
                            <div className="p-4 flex overflow-x-auto gap-3 bg-gray-50">
                                {(rental.roomImages && rental.roomImages.length > 0
                                    ? rental.roomImages.slice(0, 5)
                                    : [{ imageUrl: "/default-room.jpg", isMain: false }]
                                ).map((img, index) => (
                                    <div
                                        key={index}
                                        className={`flex-shrink-0 w-20 h-20 cursor-pointer rounded-xl overflow-hidden border-2 ${mainImg.imageUrl === img.imageUrl ? "border-blue-500" : "border-transparent"} hover:border-blue-500 transition-all duration-300 relative`}
                                        onClick={() => {
                                            setMainImg(img);
                                            // Chuyển slide carousel khi click thumbnail
                                            (document.querySelectorAll('.ant-carousel .slick-dots li button')[index] as HTMLButtonElement | undefined)?.click();
                                        }}
                                        title={img.isMain ? "Xem 360°" : ""}
                                    >
                                        <img
                                            src={img.imageUrl}
                                            alt={`Thumbnail ${index + 1}`}
                                            className="w-full h-full object-cover"
                                        />
                                        {img.isMain && (
                                            <div className="absolute top-1 left-1 bg-black/60 text-white px-2 py-0.5 rounded text-xs">
                                                360°
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>



                        {/* Rental Info */}
                        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
                            <div className="flex justify-between items-start mb-6">
                                <div>
                                    <h1 className="text-3xl font-bold text-gray-800 mb-2">{formatService.capitalizeWords(rental.title)}</h1>
                                    <div className="text-3xl font-bold text-red-500">
                                        {formatService.formatPrice(rental.price)}
                                    </div>
                                </div>
                                <Button
                                    icon={isSaved ? <HeartFilled /> : <HeartOutlined />}
                                    onClick={toggleSave}
                                    className={`flex items-center border-2 rounded-xl px-4 py-2 ${isSaved
                                        ? "text-red-500 border-red-500 bg-red-50"
                                        : "text-gray-400 border-gray-300 hover:border-red-500 hover:text-red-500"
                                        }`}
                                    size="large"
                                >
                                    {isSaved ? "Đã lưu" : "Lưu"}
                                </Button>

                            </div>

                            <div className="flex items-center gap-2 text-gray-600 mb-6 p-3 bg-blue-50 rounded-xl">
                                <EnvironmentOutlined className="text-blue-500 text-lg" />
                                <span className="font-medium">
                                    {/* {rental.ward.name}, {rental.ward.district.name}, {rental.ward.district.province.name} */}
                                    {formatService.capitalizeWords(rental.address)}, {formatService.capitalizeWords(rental.ward.name)}, {formatService.capitalizeWords(rental.ward.district.name)}, {formatService.capitalizeWords(rental.ward.district.province.name)}
                                </span>
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
                                <div className="flex flex-col items-center p-4 bg-gradient-to-br from-red-50 to-pink-50 rounded-xl border border-red-100">
                                    <DollarOutlined className="text-red-500 text-2xl mb-2" />
                                    <div className="text-sm text-gray-500 text-center">Giá thuê</div>
                                    <div className="font-bold text-red-500 text-center">
                                        {formatService.formatPrice(rental.price)}
                                    </div>
                                </div>

                                <div className="flex flex-col items-center p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
                                    <ExpandOutlined className="text-blue-500 text-2xl mb-2" />
                                    <div className="text-sm text-gray-500">Diện tích</div>
                                    <div className="font-bold text-blue-500">{rental.area} m²</div>
                                </div>

                                <div className="flex flex-col items-center p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border border-green-100">
                                    <HomeOutlined className="text-green-500 text-2xl mb-2" />
                                    <div className="text-sm text-gray-500 text-center">Loại phòng</div>
                                    <div className="font-bold text-green-500 text-center">{roomType?.name}</div>
                                </div>

                                <div className="flex flex-col items-center p-4 bg-gradient-to-br from-purple-50 to-violet-50 rounded-xl border border-purple-100">
                                    <UserOutlined className="text-purple-500 text-2xl mb-2" />
                                    <div className="text-sm text-gray-500 text-center">Số người ở</div>
                                    <div className="font-bold text-purple-500">{rental.area || 1} người</div>
                                </div>

                                <div className="flex flex-col items-center p-4 bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl border border-orange-100">
                                    <CalendarOutlined className="text-orange-500 text-2xl mb-2" />
                                    <div className="text-sm text-gray-500 text-center">Có sẵn từ</div>
                                    <div className="font-bold text-orange-500 text-center">
                                        {formatService.formatDate(rental.createdAt)}
                                    </div>
                                </div>
                            </div>

                            <Tabs
                                defaultActiveKey="1"
                                items={tabItems}
                                className="rental-detail-tabs"
                            />
                        </div>
                    </Col>

                    <Col xs={24} lg={8}>
                        {/* Landlord Info */}
                        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
                            <div className="flex items-center gap-4 mb-6">
                                <Badge dot={true} color="green">
                                    {true ? (
                                        <img
                                            src={rental.owner.avatar || "/public/image/avata.png"}
                                            alt={"Chủ trọ"}
                                            className="w-16 h-16 rounded-full object-cover border-4 border-gray-100"
                                        />
                                    ) : (
                                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-xl border-4 border-gray-100">
                                            <UserOutlined />
                                        </div>
                                    )}
                                </Badge>
                                <div>
                                    <h3 className="font-bold text-xl text-gray-800">{formatService.capitalizeWords(rental.owner.name)}</h3>
                                    <p className="text-gray-500 flex items-center gap-1">
                                        <ClockCircleOutlined />
                                        {true ? (
                                            <span className="text-green-500 font-medium">🟢 Đang hoạt động</span>
                                        ) : (
                                            <span className="text-gray-500">⚫ Không hoạt động</span>
                                        )}
                                    </p>
                                </div>
                            </div>

                            <Divider className="my-4" />

                            <div className="space-y-4 mb-6">
                                <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl">
                                    <PhoneOutlined className="text-blue-500 text-lg" />

                                    {rental.owner.phone}
                                </div>
                                <div className="flex items-center gap-3 p-3 bg-green-50 rounded-xl">
                                    <MailOutlined className="text-green-500 text-lg" />
                                    chamsockhachhang@trosinhvienuytin.me
                                </div>
                            </div>

                            <div className="space-y-3">
                                <Button
                                    className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 border-0 rounded-xl h-12 font-semibold"
                                    onClick={showContactModal}
                                >
                                    <MailOutlined /> Liên hệ với chúng tôi
                                </Button>

                            </div>
                        </div>

                        {/* Location Info with Google Maps */}

                        <MapWithDirection
                            destinationCoords={[rental.longitude, rental.latitude]}
                        />

                        {/* Similar Listings */}

                    </Col>
                </Row>
            </main>



            {/* Contact Modal */}
            <Modal
                title={<div className="text-center font-bold text-xl">💬 Liên hệ với tư vấn viên </div>}
                open={isContactModalOpen}
                onCancel={handleContactCancel}
                footer={[
                    <Button
                        key="back"
                        onClick={handleContactCancel}
                        className="border-gray-300 text-gray-600 rounded-xl px-6"
                    >
                        Hủy
                    </Button>,
                    <Button
                        key="submit"
                        onClick={handleContactSubmit}
                        className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 border-0 rounded-xl px-6"
                    >
                        Gửi tin nhắn
                    </Button>,
                ]}
                className="rental-contact-modal"
            >
                <Form form={contactForm} layout="vertical" className="mt-4">
                    <div className="mb-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
                        <p className="font-semibold text-gray-800">{rental.title}</p>
                        <p className="text-red-500 font-bold text-lg">{formatService.formatPrice(rental.price)}</p>
                    </div>

                    <Form.Item
                        name="name"
                        label="👤 Họ và tên"
                        rules={[
                            { required: true, message: "Vui lòng nhập họ và tên của bạn!" },
                        ]}
                    >
                        <Input placeholder="Nhập họ và tên của bạn" className="rounded-xl" />
                    </Form.Item>

                    <Form.Item
                        name="phone"
                        label="📞 Số điện thoại"
                        rules={[
                            {
                                required: true,
                                message: "Vui lòng nhập số điện thoại của bạn!",
                            },
                        ]}
                    >
                        <Input placeholder="Nhập số điện thoại của bạn" className="rounded-xl" />
                    </Form.Item>

                    <Form.Item
                        name="message"
                        label="💬 Nội dung"
                        rules={[
                            { required: true, message: "Vui lòng nhập nội dung tin nhắn!" },
                        ]}
                    >
                        <TextArea
                            rows={4}
                            placeholder="Tôi quan tâm đến phòng trọ này và muốn biết thêm thông tin..."
                            className="rounded-xl"
                        />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default RentalDetail;