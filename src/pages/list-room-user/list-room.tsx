import { useState, useEffect } from "react";
import {
    Row,
    Col,
    Card,
    Pagination,
    Empty,
    Typography,
    Space,
    Tag,
    Spin,
} from "antd";
import {
    EnvironmentOutlined,
    EyeOutlined, FilterOutlined
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import SearchBar from "../searchBar/search-bar";
import SidebarFilter from "../sidebar-fillter/sidebar-fillter";
import { RoomService } from "../../services/roomService";
import type { RoomDetail, RoomSearchParams } from "../../types/room";
import { formatService } from "../../services/formatService";


const { Title, Text } = Typography;
const { Meta } = Card;

const ListRoom = () => {
    const navigate = useNavigate();
    const [filteredRentals, setFilteredRentals] = useState<RoomDetail[]>([]);
    const [searchParams, setSearchParams] = useState<RoomSearchParams>({});
    const [sidebarFilters, setSidebarFilters] = useState<RoomSearchParams>({});
    const [loading, setLoading] = useState(false);
    const [showMobileFilters, setShowMobileFilters] = useState(false);

    const [pagination, setPagination] = useState({
        pageNumber: 1,
        pageSize: 6,
        totalPages: 0,
        totalCount: 0,
    });

    const handleSearch = (values: RoomSearchParams) => {
        setLoading(true);
        setSearchParams(values);


        // Simulate API call
        setTimeout(() => {
            applyFilters(values, sidebarFilters, 1);
            setLoading(false);
        }, 800);
    };

    const handleSidebarFilter = (values: RoomSearchParams) => {
        setLoading(true);
        setSidebarFilters(values);


        // Simulate API call
        setTimeout(() => {
            applyFilters(searchParams, values, 1);
            setLoading(false);
        }, 500);
    };

    useEffect(() => {
        applyFilters(searchParams, sidebarFilters, pagination.pageNumber);;
    }, []);



    const applyFilters = async (search: RoomSearchParams,
        sidebar: RoomSearchParams,
        page = 1) => {

        setLoading(true);

        const combinedParams: RoomSearchParams = {
            title: search?.title,
            district: sidebar.district || search.district,
            roomTypeId: sidebar.roomTypeId || search.roomTypeId,
            minPrice: sidebar.minPrice || search.minPrice,
            maxPrice: sidebar.maxPrice || search.maxPrice,
            pageNumber: page,
            pageSize: pagination.pageSize,
        };

        try {
            const response = await RoomService.searchRooms(combinedParams);
            const rooms = response.items || [];

            // Gọi tiếp API để lấy thông tin roomType cho từng phòng (song song)
            const roomsWithType = await Promise.all(
                rooms.map(async (room) => {
                    try {
                        const roomType = await RoomService.getRoomTypesById(room.roomTypeId);
                        return { ...room, roomType }; // gán thêm thông tin loại phòng
                    } catch (err) {
                        console.warn("Không lấy được roomTypeId:", room.roomTypeId, err);
                        return { ...room, roomType: undefined }; // fallback
                    }
                })
            );

            setFilteredRentals(roomsWithType);

            setPagination({
                pageNumber: response.pageNumber,
                pageSize: response.pageSize,
                totalPages: response.totalPages,
                totalCount: response.totalCount,
            });

        } catch (error) {
            console.error("Lỗi khi gọi API searchRooms:", error);
        } finally {
            setLoading(false);
        }
    };





    const handleCardClick = (rental: RoomDetail) => {
        navigate(`/list-room/${rental.roomId}`);
    };

    const handlePageChange = (page: number) => {
        setPagination((prev) => ({ ...prev, pageNumber: page }));
        applyFilters(searchParams, sidebarFilters, page);
    };




    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-400 via-blue-300 to-teal-400 text-white py-20">
                <div className="container mx-auto px-4">

                    {/* Search Section */}
                    <SearchBar onSearch={handleSearch} />
                </div>
            </div>

            {/* Results Section */}
            <div className="container mx-auto px-4 py-8">
                <Row gutter={[24, 24]}>
                    {/* Sidebar Filter - LEFT SIDE */}
                    <Col xs={24} lg={6}>
                        <div className={`lg:block ${showMobileFilters ? 'block' : 'hidden'}`}>
                            <SidebarFilter onFilterChange={handleSidebarFilter} />
                        </div>
                    </Col>

                    {/* Main Content - RIGHT SIDE */}
                    <Col xs={24} lg={18}>
                        {/* Results Header */}
                        <div className="flex justify-between items-start mb-6">
                            <div>
                                <Title level={3} className="mb-2 text-gray-800">
                                    📋 Kết quả tìm kiếm
                                </Title>
                                <Text className="text-gray-600 text-lg">
                                    {loading ? "Đang tìm kiếm..." : `Tìm thấy ${filteredRentals.length} kết quả phù hợp`}
                                </Text>
                            </div>

                            {/* Mobile Filter Button */}
                            <div className="lg:hidden">
                                <button
                                    onClick={() => setShowMobileFilters(!showMobileFilters)}
                                    className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                                >
                                    <FilterOutlined />
                                    Bộ lọc
                                </button>
                            </div>
                        </div>

                        {/* Active Filters */}

                        {/* {hasActiveFilters && (
                            <Card className="mb-6 rounded-xl border-0 shadow-sm">
                                <div className="flex items-center gap-2 mb-3">
                                    <FilterOutlined className="text-blue-500" />
                                    <Text strong className="text-gray-800">Bộ lọc đang áp dụng:</Text>
                                </div>
                                <div className="flex flex-wrap gap-2"> */}
                        {/* {searchParams?.roomTypeId && (
                                        <Tag
                                            color="blue"
                                            closable
                                            onClose={() => removeFilter('roomTypeId')}
                                            className="mb-1 px-3 py-1 rounded-full"
                                        >
                                            🏷️ Tên: {searchParams.roomTypeId}
                                        </Tag>
                                    )}
                                    {searchParams?.district && (
                                        <Tag
                                            color="green"
                                            closable
                                            onClose={() => removeFilter('district')}
                                            className="mb-1 px-3 py-1 rounded-full"
                                        >
                                            📍 {searchParams.district}
                                        </Tag>
                                    )} */}

                        {/* {sidebarFilters.rating && (
                                        <Tag
                                            color="orange"
                                            closable
                                            onClose={() => removeFilter('rating', undefined, 'sidebar')}
                                            className="mb-1 px-3 py-1 rounded-full"
                                        >
                                            ⭐ Từ {sidebarFilters.rating} sao
                                        </Tag>
                                    )} */}
                        {/* 
                                </div>
                            </Card>
                        )} */}

                        {/* Loading State */}
                        {loading ? (
                            <div className="text-center py-20">
                                <Spin size="large" spinning={loading} tip="Đang tìm kiếm phòng trọ phù hợp...">
                                    <div className="h-20" />
                                </Spin>
                            </div>
                        ) : (
                            <>
                                {/* Results Grid */}
                                {filteredRentals.length === 0 ? (
                                    <Card className="text-center py-20 rounded-xl border-0 shadow-sm">
                                        <Empty
                                            description={
                                                <div className="space-y-4">
                                                    <Text className="text-gray-500 text-lg block">
                                                        Không tìm thấy kết quả phù hợp
                                                    </Text>
                                                    <div className="space-y-2">
                                                        <Text className="text-gray-500 text-sm block">💡 Gợi ý:</Text>
                                                        <div className="text-gray-500 text-sm space-y-1">
                                                            <div>• Thử tìm kiếm với từ khóa ngắn gọn hơn</div>
                                                            <div>• Mở rộng khu vực tìm kiếm</div>
                                                            <div>• Điều chỉnh khoảng giá phù hợp hơn</div>
                                                        </div>
                                                    </div>
                                                </div>
                                            }
                                            className="mb-4"
                                        />
                                    </Card>
                                ) : (
                                    <>
                                        <Row gutter={[20, 20]} className="mb-8">
                                            {filteredRentals.map((rental) => (
                                                <Col xs={24} sm={12} xl={8} key={rental.roomId}>
                                                    <Card
                                                        hoverable
                                                        cover={
                                                            <div className="relative">
                                                                <img
                                                                    alt={rental.title}
                                                                    src={rental.roomImages.find(img => img.isMain === false)?.imageUrl || "/default-room.jpg"}
                                                                    className="w-full h-52 object-cover"
                                                                />

                                                                <div className="absolute top-3 left-3">
                                                                    <Tag color="red" className="px-3 py-1 rounded-full font-medium">
                                                                        ⭐ Ưu đãi
                                                                    </Tag>
                                                                </div>

                                                                <div className="absolute top-3 right-3">
                                                                    <Tag color="blue" className="px-3 py-1 rounded-full font-medium">
                                                                        {rental.roomType?.name || "Chưa xác định"}
                                                                    </Tag>
                                                                </div>
                                                                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                                                                    <div className="text-white font-bold text-xl">
                                                                        {formatService.formatPrice(rental.price)}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        }
                                                        actions={[
                                                            <Space key="view" className="text-blue-500 font-medium">
                                                                <EyeOutlined />
                                                                Xem chi tiết
                                                            </Space>,
                                                        ]}
                                                        onClick={() => handleCardClick(rental)}
                                                        className="h-full transition-all duration-300 hover:shadow-xl rounded-xl border-0 overflow-hidden"
                                                    >
                                                        <Meta
                                                            title={
                                                                <div>
                                                                    <Text strong className="text-lg line-clamp-2 text-gray-800">
                                                                        {rental.title}
                                                                    </Text>
                                                                </div>
                                                            }
                                                            description={
                                                                <div className="space-y-3">
                                                                    <div className="flex items-center gap-2 text-gray-600">
                                                                        <EnvironmentOutlined className="text-blue-500" />
                                                                        <Text className="text-sm">
                                                                            {formatService.capitalizeWords(rental.address)}, {formatService.capitalizeWords(rental.ward.name)}, {formatService.capitalizeWords(rental.ward.district.name)}, {formatService.capitalizeWords(rental.ward.district.province.name)}
                                                                        </Text>
                                                                    </div>
                                                                    <Text className="text-gray-500 text-sm line-clamp-2">
                                                                        {rental.description || "Chưa có mô tả"}
                                                                    </Text>
                                                                    <div className="flex justify-between text-sm text-gray-500 pt-2 border-t border-gray-100">
                                                                        <span className="font-medium">📐 {rental.area}m²</span>
                                                                        <span className="font-medium">👥 2 người</span>

                                                                        <span className="font-medium">⭐ 3.9</span>

                                                                    </div>
                                                                </div>
                                                            }
                                                        />
                                                    </Card>
                                                </Col>
                                            ))}
                                        </Row>

                                        {/* Pagination */}
                                        {filteredRentals.length > 0 && pagination.totalPages > 1 && (
                                            <div className="text-center mt-6">
                                                <Card className="inline-block rounded-xl border-0 shadow-sm px-4 py-2">
                                                    <Pagination
                                                        current={pagination.pageNumber}
                                                        total={pagination.totalCount}
                                                        pageSize={pagination.pageSize}
                                                        onChange={handlePageChange}
                                                        showSizeChanger={false}
                                                    />
                                                </Card>
                                            </div>
                                        )}

                                    </>
                                )}
                            </>
                        )}
                    </Col>
                </Row>
            </div>


        </div>
    );
};

export default ListRoom;