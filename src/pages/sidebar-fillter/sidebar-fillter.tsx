import { useState, useEffect } from "react";
import {
    Card,
    Select,
    Slider,
    InputNumber,
    Button,
    Space,
    Typography,
    Divider,
    Rate,
    Checkbox,
    Radio,
    Input,
    Cascader
} from "antd";
import {
    FilterOutlined,
    HomeOutlined,
    DollarOutlined,
    UserOutlined,
    StarOutlined,
    CalendarOutlined,
    ClearOutlined,
} from "@ant-design/icons";
import { occupancyOptions } from "../data/test";
import { LocationService } from "../../services/locationService";
import type { CascaderOption, Location } from "../../types/location";
import { RoomService } from "../../services/roomService";
import type { RoomSearchParams } from "../../types/room";

const { Title, Text } = Typography;

export interface SidebarFilterProps {
    onFilterChange?: (filters: RoomSearchParams) => void;
    className?: string;
}


const amenitiesList = [
    "Máy lạnh",
    "Tủ lạnh",
    "Wifi",
    "Giường",
    "Tủ quần áo",
    "Nhà vệ sinh riêng",
    "Bếp",
    "Tivi",
    "Máy giặt",
    "Gác lửng",
    "Ban công",
    "Dọn phòng",
    "Bảo vệ 24/7",
    "Thang máy",
    "Hồ bơi",
    "Phòng gym",
];


const mapToOption = (location: Location, isLeaf = false): CascaderOption => ({
    label: location.name,
    value: location.code,
    isLeaf,
});
const SidebarFilter = ({ onFilterChange, className }: SidebarFilterProps) => {
    const [selectedRoomTypes, setSelectedRoomTypes] = useState<string>();
    const [priceRange, setPriceRange] = useState<[number, number]>([0, 20000000]);
    const [selectedOccupancy, setSelectedOccupancy] = useState<string>();
    const [areaRange, setAreaRange] = useState<[number, number]>([0, 100]);
    const [minRating, setMinRating] = useState<number>(0);
    const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
    const [availableFrom, setAvailableFrom] = useState<string>("");
    const [location, setLocation] = useState<string[]>([]);
    const [cascaderOptions, setCascaderOptions] = useState<CascaderOption[]>([]);
    const [roomTypeOptions, setRoomTypeOptions] = useState<{ label: string; value: string }[]>([]);


    // Load Tỉnh/Thành khi component mount
    useEffect(() => {
        const fetchInitialData = async () => {
            try {
                const [provinces, types] = await Promise.all([
                    LocationService.getProvinces(),
                    RoomService.getRoomTypes()
                ]);

                setCascaderOptions(provinces.map((p) => mapToOption(p)));

                const typeOptions = types.map((type) => ({
                    label: type.name,
                    value: type.roomTypeId,
                }));
                setRoomTypeOptions(typeOptions);
            } catch (error) {
                console.error("Lỗi khi tải dữ liệu tỉnh/thành hoặc loại phòng:", error);
            }
        };

        fetchInitialData();
    }, []);


    // Load Quận/Huyện và Xã/Phường khi chọn trong Cascader
    const loadData = async (selectedOptions: CascaderOption[]) => {
        const target = selectedOptions[selectedOptions.length - 1];
        target.loading = true;

        if (selectedOptions.length === 1) {
            const districts = await LocationService.getDistrictsByProvinceCode(target.value);
            target.children = districts.map((d) => mapToOption(d));
        } else if (selectedOptions.length === 2) {
            const wards = await LocationService.getWardsByDistrictCode(target.value);
            target.children = wards.map((w) => mapToOption(w, true));
        }

        target.loading = false;
        setCascaderOptions([...cascaderOptions]); // cập nhật options hiển thị
    };

    // Áp dụng các bộ lọc khi nhấn nút "Tìm kiếm" / "Áp dụng bộ lọc"
    const handleApplyFilters = () => {
        onFilterChange?.({
            district: location.length >= 2 ? location[0] : undefined,
            roomTypeId: selectedRoomTypes,
            minPrice: priceRange[0],
            maxPrice: priceRange[1],
        });
    };

    // Reset toàn bộ bộ lọc về mặc định
    const handleClearFilters = () => {
        setSelectedRoomTypes('');
        setPriceRange([0, 20000000]);
        setSelectedOccupancy(undefined);
        setAreaRange([0, 100]);
        setLocation([]);
        setMinRating(0);
        setSelectedAmenities([]);
        setAvailableFrom("");
        onFilterChange?.({});
    };


    const formatPrice = (value: number) => {
        if (value >= 1000000) {
            return `${(value / 1000000).toFixed(1)}tr`;
        }
        return `${(value / 1000).toFixed(0)}k`;
    };

    return (
        <div className={`space-y-4 ${className}`}>
            {/* Header */}
            <Card className="sticky top-4">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                        <FilterOutlined className="text-blue-500 text-lg" />
                        <Title level={4} className="mb-0">
                            Bộ lọc tìm kiếm
                        </Title>
                    </div>
                    <Button
                        type="text"
                        size="small"
                        icon={<ClearOutlined />}
                        onClick={handleClearFilters}
                        className="text-gray-500"
                    >
                        Xóa tất cả
                    </Button>
                </div>

                {/* Room Type Filter */}
                <div className="mb-6">
                    <Text strong className="flex items-center gap-1 mb-3">
                        <HomeOutlined className="text-green-500" />
                        Loại phòng
                    </Text>
                    <Select

                        placeholder="Chọn loại phòng"
                        options={roomTypeOptions}
                        value={selectedRoomTypes}
                        onChange={setSelectedRoomTypes}
                        className="w-full"
                        allowClear
                    />
                </div>

                {/* Price Range Filter */}
                <div className="mb-6">
                    <Text strong className="flex items-center gap-1 mb-3">
                        <DollarOutlined className="text-red-500" />
                        Khoảng giá (VNĐ)
                    </Text>
                    <div className="px-2">
                        <Slider
                            range
                            min={0}
                            max={20000000}
                            step={500000}
                            value={priceRange}
                            onChange={(value) => setPriceRange(value as [number, number])}
                            tooltip={{
                                formatter: (value?: number) =>
                                    typeof value === "number" ? formatPrice(value) : "",
                            }}

                        />
                        <div className="flex justify-between mt-2 gap-2">
                            <InputNumber
                                min={0}
                                max={20000000}
                                value={priceRange[0]}
                                onChange={(value) =>
                                    setPriceRange([value || 0, priceRange[1]])
                                }
                                formatter={(value) => formatPrice(Number(value))}
                                parser={(value) => {
                                    const num = parseFloat(value?.replace(/tr|k/g, "") || "0");
                                    return value?.includes("tr") ? num * 1000000 : num * 1000;
                                }}
                                size="small"
                                className="flex-1"
                            />
                            <InputNumber
                                min={0}
                                max={20000000}
                                value={priceRange[1]}
                                onChange={(value) =>
                                    setPriceRange([priceRange[0], value || 20000000])
                                }
                                formatter={(value) => formatPrice(Number(value))}
                                parser={(value) => {
                                    const num = parseFloat(value?.replace(/tr|k/g, "") || "0");
                                    return value?.includes("tr") ? num * 1000000 : num * 1000;
                                }}
                                size="small"
                                className="flex-1"
                            />
                        </div>
                    </div>
                </div>

                {/* Districts Filter */}
                <div className="mb-6">
                    <Cascader
                        options={cascaderOptions}
                        loadData={loadData}
                        onChange={(value) => setLocation(value as string[])}
                        placeholder="Chọn Tỉnh / Huyện / Xã"
                        allowClear
                        className="!w-full"
                        showSearch={{
                            filter: (inputValue, path) =>
                                path.some((option) =>
                                    option.label?.toLowerCase().includes(inputValue.toLowerCase())
                                ),
                        }}
                    />

                </div>

                {/* Occupancy Filter */}
                <div className="mb-6">
                    <Text strong className="flex items-center gap-1 mb-3">
                        <UserOutlined className="text-purple-500" />
                        Số người ở
                    </Text>
                    <Radio.Group
                        value={selectedOccupancy}
                        onChange={(e) => setSelectedOccupancy(e.target.value)}
                        className="w-full"
                    >
                        <Space direction="vertical" className="w-full">
                            {occupancyOptions.map(option => (
                                <Radio key={option.value} value={option.value}>
                                    {option.label}
                                </Radio>
                            ))}
                        </Space>
                    </Radio.Group>
                </div>

                {/* Area Range Filter */}
                <div className="mb-6">
                    <Text strong className="flex items-center gap-1 mb-3">
                        Diện tích (m²)
                    </Text>
                    <div className="px-2">
                        <Slider
                            range
                            min={0}
                            max={100}
                            step={5}
                            value={areaRange}
                            onChange={(value) => setAreaRange(value as [number, number])}
                        />
                        <div className="flex justify-between mt-2 gap-2">
                            <InputNumber
                                min={0}
                                max={100}
                                value={areaRange[0]}
                                onChange={(value) =>
                                    setAreaRange([value || 0, areaRange[1]])
                                }
                                size="small"
                                className="flex-1"
                                suffix="m²"
                            />
                            <InputNumber
                                min={0}
                                max={100}
                                value={areaRange[1]}
                                onChange={(value) =>
                                    setAreaRange([areaRange[0], value || 100])
                                }
                                size="small"
                                className="flex-1"
                                suffix="m²"
                            />
                        </div>
                    </div>
                </div>

                {/* Rating Filter */}
                <div className="mb-6">
                    <Text strong className="flex items-center gap-1 mb-3">
                        <StarOutlined className="text-yellow-500" />
                        Đánh giá tối thiểu
                    </Text>
                    <Rate
                        value={minRating}
                        onChange={setMinRating}
                        allowClear
                        character="★"
                    />
                </div>

                {/* Available From */}
                <div className="mb-6">
                    <Text strong className="flex items-center gap-1 mb-3">
                        <CalendarOutlined className="text-indigo-500" />
                        Có sẵn từ
                    </Text>
                    <Input
                        type="date"
                        value={availableFrom}
                        onChange={(e) => setAvailableFrom(e.target.value)}
                        className="w-full"
                    />
                </div>

                <Divider />

                {/* Amenities Filter */}
                <div className="mb-6">
                    <Text strong className="mb-3 block">
                        Tiện nghi
                    </Text>
                    <div className="max-h-48 overflow-y-auto">
                        <Checkbox.Group
                            value={selectedAmenities}
                            onChange={(checkedValues) => setSelectedAmenities(checkedValues)}
                        >
                            <div className="max-h-48 overflow-y-auto">
                                <Space direction="vertical" className="w-full">
                                    {amenitiesList.map((amenity) => (
                                        <Checkbox key={amenity} value={amenity} className="w-full">
                                            {amenity}
                                        </Checkbox>
                                    ))}
                                </Space>
                            </div>
                        </Checkbox.Group>
                    </div>
                </div>

                {/* Apply Button */}
                <Button
                    type="primary"
                    onClick={handleApplyFilters}
                    className="w-full bg-blue-500 hover:bg-blue-600"
                    size="large"
                >
                    Áp dụng bộ lọc
                </Button>
            </Card>
        </div>
    );
};

export default SidebarFilter;