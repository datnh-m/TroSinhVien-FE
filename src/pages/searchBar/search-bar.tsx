import {
    Cascader,
    Input,
    Button,
    Space,
    Select,
    Slider,
    InputNumber,
    Row,
    Col,
    Typography,
} from "antd";
import {
    SearchOutlined,
    EnvironmentOutlined,
    DownOutlined,
    UpOutlined,
    HomeOutlined,
    DollarOutlined,
    UserOutlined,
} from "@ant-design/icons";
import { useState, useEffect } from "react";
import type { Location, CascaderOption } from "../../types/location";
import { LocationService } from "../../services/locationService";

import {
    occupancyOptions,
} from "../data/test";
import { RoomService } from "../../services/roomService";
import type { RoomSearchParams } from "../../types/room";

const { Text } = Typography;

export interface LocationSearchProps {
    onSearch?: (values: RoomSearchParams) => void;
    className?: string;
}

const mapToOption = (location: Location, isLeaf = false): CascaderOption => ({
    label: location.name,
    value: location.code,
    isLeaf,
});

const SearchBar = ({ onSearch, className }: LocationSearchProps) => {
    const [location, setLocation] = useState<string[]>([]);
    const [roomName, setRoomName] = useState<string>("");
    const [showAdvanced, setShowAdvanced] = useState(false);
    const [selectedRoomTypes, setSelectedRoomTypes] = useState<string>();
    const [priceRange, setPriceRange] = useState<[number, number]>([0, 20000000]);
    const [selectedOccupancy, setSelectedOccupancy] = useState<string>();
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
        setCascaderOptions([...cascaderOptions]);
    };

    const handleSearch = () => {
        onSearch?.({
            district: location.length >= 2 ? location[0] : undefined,
            title: roomName.trim() || undefined,
            roomTypeId: selectedRoomTypes,
            minPrice: showAdvanced ? priceRange[0] : undefined,
            maxPrice: showAdvanced ? priceRange[1] : undefined,
            // Bạn có thể bỏ occupancy nếu API chưa hỗ trợ
        });
    };


    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === "Enter") {
            handleSearch();
        }
    };

    const handleClearFilters = () => {
        setLocation([]);
        setRoomName("");
        setSelectedRoomTypes('');
        setPriceRange([0, 20000000]);
        setSelectedOccupancy(undefined);
        onSearch?.({});
    };

    const formatPrice = (value: number) => {
        if (value >= 1000000) {
            return `${(value / 1000000).toFixed(1)}tr`;
        }
        return `${(value / 1000).toFixed(0)}k`;
    };

    return (
        <div className={`bg-white rounded-lg shadow-lg p-6 ${className}`}>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                <div className="md:col-span-2">
                    <label className="text-sm font-medium text-gray-700 flex items-center gap-1 mb-2">
                        <EnvironmentOutlined className="text-blue-500" />
                        Tỉnh/Thành - Quận/Huyện - Xã/Phường
                    </label>
                    <Cascader
                        options={cascaderOptions}
                        loadData={loadData}
                        onChange={(value) => setLocation(value as string[])}
                        placeholder="Chọn địa điểm"
                        size="large"
                        allowClear
                        showSearch={{
                            filter: (inputValue, path) =>
                                path.some((option) =>
                                    option.label
                                        ?.toLowerCase()
                                        .includes(inputValue.toLowerCase()),
                                ),
                        }}
                        className="!w-full"
                    />
                </div>

                <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">
                        Tên phòng
                    </label>
                    <Input
                        placeholder="Nhập tên phòng..."
                        value={roomName}
                        onChange={(e) => setRoomName(e.target.value)}
                        onPressEnter={handleKeyPress}
                        size="large"
                        allowClear
                    />
                </div>

                <div className="flex items-end">
                    <Button
                        type="primary"
                        icon={<SearchOutlined />}
                        onClick={handleSearch}
                        size="large"
                        className="w-full bg-blue-500 hover:bg-blue-600 border-blue-500 hover:border-blue-600"
                    >
                        Tìm kiếm
                    </Button>
                </div>
            </div>

            <div className="text-center mb-4">
                <Button
                    type="link"
                    icon={showAdvanced ? <UpOutlined /> : <DownOutlined />}
                    onClick={() => setShowAdvanced(!showAdvanced)}
                    className="text-blue-500 hover:text-blue-600"
                >
                    {showAdvanced ? "Ẩn bớt" : "Hiển thị thêm"}
                </Button>
            </div>

            {showAdvanced && (
                <div className="border-t pt-4 space-y-6">
                    <div className="text-center mb-4">
                        <Text className="text-gray-600 text-sm">
                            Bộ lọc nâng cao để tìm kiếm chính xác hơn
                        </Text>
                    </div>

                    <Row gutter={[16, 24]}>
                        <Col xs={24} md={8}>
                            <div className="space-y-2">
                                <Text strong className="flex items-center gap-1">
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
                                    size="large"
                                />
                            </div>
                        </Col>

                        <Col xs={24} md={8}>
                            <div className="space-y-2">
                                <Text strong className="flex items-center gap-1">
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
                                        onChange={(value) =>
                                            setPriceRange(value as [number, number])
                                        }
                                        tooltip={{
                                            formatter: (value?: number) =>
                                                value !== undefined ? formatPrice(value) : "",
                                        }}
                                    />
                                    <div className="flex justify-between mt-2">
                                        <InputNumber
                                            min={0}
                                            max={20000000}
                                            value={priceRange[0]}
                                            onChange={(value) =>
                                                setPriceRange([value || 0, priceRange[1]])
                                            }
                                            formatter={(value) =>
                                                formatPrice(Number(value))
                                            }
                                            parser={(value) => {
                                                const num = parseFloat(
                                                    value?.replace(/tr|k/g, "") || "0"
                                                );
                                                return value?.includes("tr")
                                                    ? num * 1000000
                                                    : num * 1000;
                                            }}
                                            size="small"
                                            className="w-20"
                                        />
                                        <span className="text-gray-500 self-center">-</span>
                                        <InputNumber
                                            min={0}
                                            max={20000000}
                                            value={priceRange[1]}
                                            onChange={(value) =>
                                                setPriceRange([priceRange[0], value || 20000000])
                                            }
                                            formatter={(value) =>
                                                formatPrice(Number(value))
                                            }
                                            parser={(value) => {
                                                const num = parseFloat(
                                                    value?.replace(/tr|k/g, "") || "0"
                                                );
                                                return value?.includes("tr")
                                                    ? num * 1000000
                                                    : num * 1000;
                                            }}
                                            size="small"
                                            className="w-20"
                                        />
                                    </div>
                                </div>
                            </div>
                        </Col>

                        <Col xs={24} md={8}>
                            <div className="space-y-2">
                                <Text strong className="flex items-center gap-1">
                                    <UserOutlined className="text-purple-500" />
                                    Số người ở
                                </Text>
                                <Select
                                    placeholder="Chọn số người"
                                    options={occupancyOptions}
                                    value={selectedOccupancy}
                                    onChange={setSelectedOccupancy}
                                    className="w-full"
                                    allowClear
                                    size="large"
                                />
                            </div>
                        </Col>
                    </Row>

                    <div className="border-t pt-4 flex justify-center">
                        <Space>
                            <Button
                                type="primary"
                                onClick={handleSearch}
                                className="bg-blue-500 hover:bg-blue-600"
                                size="large"
                            >
                                Áp dụng bộ lọc
                            </Button>
                            <Button onClick={handleClearFilters} size="large">
                                Xóa tất cả
                            </Button>
                        </Space>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SearchBar;