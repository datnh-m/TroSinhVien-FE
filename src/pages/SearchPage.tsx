
import type React from "react"
import { useState } from "react"
import { Link } from "react-router-dom"

const SearchPage: React.FC = () => {
    const [priceRange, setPriceRange] = useState([1, 5])
    const [filters, setFilters] = useState({
        location: "",
        propertyType: "",
        minPrice: 1,
        maxPrice: 5,
        area: "",
    })

    const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = Number(e.target.value)
        setPriceRange([1, value])
        setFilters((prev) => ({
            ...prev,
            maxPrice: value,
        }))
    }

    const handleFilterChange = (name: string, value: string) => {
        setFilters((prev) => ({
            ...prev,
            [name]: value,
        }))
    }

    const formatPrice = (price: number) => {
        return `${price} triệu`
    }

    // Dữ liệu mẫu cho phòng trọ
    const roomListings = [
        {
            id: 1,
            title: "Phòng trọ gần ĐH Bách Khoa",
            price: 1.8,
            address: "Quận Hai Bà Trưng, Hà Nội",
            area: 20,
            available: true,
            distance: "0.5km từ ĐH Bách Khoa",
            amenities: ["Điều hòa", "Nóng lạnh", "Tủ lạnh"],
        },
        {
            id: 2,
            title: "Phòng trọ sinh viên gần ĐH Kinh tế",
            price: 2.2,
            address: "Quận Cầu Giấy, Hà Nội",
            area: 25,
            available: true,
            distance: "0.3km từ ĐH Kinh tế",
            amenities: ["Điều hòa", "Nóng lạnh", "Ban công"],
        },
        {
            id: 3,
            title: "Phòng trọ cao cấp gần ĐH Ngoại thương",
            price: 3.5,
            address: "Quận Đống Đa, Hà Nội",
            area: 30,
            available: true,
            distance: "0.7km từ ĐH Ngoại thương",
            amenities: ["Điều hòa", "Nóng lạnh", "Tủ lạnh", "Máy giặt", "Ban công"],
        },
        {
            id: 4,
            title: "Phòng trọ tiện nghi gần ĐH Thương mại",
            price: 2.5,
            address: "Quận Long Biên, Hà Nội",
            area: 22,
            available: false,
            distance: "1km từ ĐH Thương mại",
            amenities: ["Điều hòa", "Nóng lạnh", "Tủ quần áo"],
        },
        {
            id: 5,
            title: "Phòng trọ sinh viên gần ĐH Xây dựng",
            price: 1.5,
            address: "Quận Thanh Xuân, Hà Nội",
            area: 18,
            available: true,
            distance: "0.4km từ ĐH Xây dựng",
            amenities: ["Điều hòa", "Nóng lạnh"],
        },
        {
            id: 6,
            title: "Phòng trọ cao cấp gần ĐH Quốc gia",
            price: 4.0,
            address: "Quận Cầu Giấy, Hà Nội",
            area: 35,
            available: true,
            distance: "0.6km từ ĐH Quốc gia",
            amenities: ["Điều hòa", "Nóng lạnh", "Tủ lạnh", "Máy giặt", "Ban công", "Bếp"],
        },
    ]

    return (
        <div className="flex flex-col min-h-screen">


            <main className="flex-1 bg-gray-50">
                <div className="container mx-auto px-4 py-6">
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                        {/* Bộ lọc */}
                        <div className="lg:col-span-1">
                            <div className="bg-white p-4 rounded-lg shadow-md">
                                <div className="flex items-center gap-2 mb-4">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="h-5 w-5 text-blue-500"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                        strokeWidth={2}
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
                                        />
                                    </svg>
                                    <h2 className="text-lg font-bold">Bộ lọc tìm kiếm</h2>
                                </div>

                                <div className="space-y-4">
                                    <div>
                                        <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">
                                            Khu vực
                                        </label>
                                        <select
                                            id="location"
                                            className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            onChange={(e) => handleFilterChange("location", e.target.value)}
                                            value={filters.location}
                                        >
                                            <option value="">Chọn khu vực</option>
                                            <option value="hai-ba-trung">Quận Hai Bà Trưng</option>
                                            <option value="cau-giay">Quận Cầu Giấy</option>
                                            <option value="dong-da">Quận Đống Đa</option>
                                            <option value="thanh-xuan">Quận Thanh Xuân</option>
                                            <option value="long-bien">Quận Long Biên</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label htmlFor="propertyType" className="block text-sm font-medium text-gray-700 mb-1">
                                            Loại phòng
                                        </label>
                                        <select
                                            id="propertyType"
                                            className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            onChange={(e) => handleFilterChange("propertyType", e.target.value)}
                                            value={filters.propertyType}
                                        >
                                            <option value="">Chọn loại phòng</option>
                                            <option value="phong-tro">Phòng trọ</option>
                                            <option value="chung-cu-mini">Chung cư mini</option>
                                            <option value="can-ho">Căn hộ</option>
                                            <option value="nha-nguyen-can">Nhà nguyên căn</option>
                                        </select>
                                    </div>

                                    <div>
                                        <div className="flex justify-between mb-1">
                                            <label htmlFor="priceRange" className="block text-sm font-medium text-gray-700">
                                                Khoảng giá
                                            </label>
                                            <span className="text-sm text-gray-600">
                                                {formatPrice(1)} - {formatPrice(priceRange[1])}
                                            </span>
                                        </div>
                                        <input
                                            type="range"
                                            id="priceRange"
                                            min="1"
                                            max="10"
                                            step="0.5"
                                            value={priceRange[1]}
                                            onChange={handlePriceChange}
                                            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="area" className="block text-sm font-medium text-gray-700 mb-1">
                                            Diện tích
                                        </label>
                                        <select
                                            id="area"
                                            className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            onChange={(e) => handleFilterChange("area", e.target.value)}
                                            value={filters.area}
                                        >
                                            <option value="">Chọn diện tích</option>
                                            <option value="duoi-20">Dưới 20m²</option>
                                            <option value="20-30">20m² - 30m²</option>
                                            <option value="30-50">30m² - 50m²</option>
                                            <option value="tren-50">Trên 50m²</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label htmlFor="school" className="block text-sm font-medium text-gray-700 mb-1">
                                            Trường đại học
                                        </label>
                                        <select
                                            id="school"
                                            className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        >
                                            <option value="">Chọn trường</option>
                                            <option value="dh-bach-khoa">ĐH Bách Khoa</option>
                                            <option value="dh-kinh-te">ĐH Kinh tế</option>
                                            <option value="dh-ngoai-thuong">ĐH Ngoại thương</option>
                                            <option value="dh-quoc-gia">ĐH Quốc gia</option>
                                            <option value="dh-xay-dung">ĐH Xây dựng</option>
                                        </select>
                                    </div>

                                    <button className="w-full py-2 px-4 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
                                        Áp dụng bộ lọc
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Danh sách phòng trọ */}
                        <div className="lg:col-span-3">
                            <div className="flex items-center justify-between mb-4">
                                <h1 className="text-2xl font-bold">Kết quả tìm kiếm</h1>
                                <div className="flex items-center gap-2">
                                    <select className="p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 w-[180px]">
                                        <option value="newest">Mới nhất</option>
                                        <option value="price-asc">Giá tăng dần</option>
                                        <option value="price-desc">Giá giảm dần</option>
                                        <option value="area-asc">Diện tích tăng dần</option>
                                        <option value="area-desc">Diện tích giảm dần</option>
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
                                {roomListings.map((room) => (
                                    <div key={room.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                                        <div className="relative">
                                            <img
                                                src={`https://via.placeholder.com/400x200?text=Phòng+trọ+${room.id}`}
                                                alt={room.title}
                                                className="w-full h-48 object-cover"
                                            />
                                            <div className="absolute top-2 right-2 bg-blue-500 text-white px-2 py-1 rounded text-sm font-medium">
                                                {room.price} triệu/tháng
                                            </div>
                                        </div>
                                        <div className="p-4">
                                            <h3 className="text-lg font-bold mb-2 truncate">{room.title}</h3>
                                            <div className="flex items-center gap-1 text-gray-600 mb-2">
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    className="h-4 w-4 flex-shrink-0"
                                                    fill="none"
                                                    viewBox="0 0 24 24"
                                                    stroke="currentColor"
                                                    strokeWidth={2}
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                                                    />
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                                </svg>
                                                <span className="text-sm truncate">{room.address}</span>
                                            </div>
                                            <div className="flex items-center gap-1 text-gray-600 mb-2">
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    className="h-4 w-4 flex-shrink-0"
                                                    fill="none"
                                                    viewBox="0 0 24 24"
                                                    stroke="currentColor"
                                                    strokeWidth={2}
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                                                    />
                                                </svg>
                                                <span className="text-sm">
                                                    {room.area}m² • {room.distance}
                                                </span>
                                            </div>
                                            <div className="flex flex-wrap gap-2 mb-3">
                                                {room.amenities.slice(0, 3).map((amenity, index) => (
                                                    <span key={index} className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded">
                                                        {amenity}
                                                    </span>
                                                ))}
                                                {room.amenities.length > 3 && (
                                                    <span className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded">
                                                        +{room.amenities.length - 3}
                                                    </span>
                                                )}
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className={`text-sm font-medium ${room.available ? "text-green-600" : "text-red-600"}`}>
                                                    {room.available ? "Còn phòng" : "Hết phòng"}
                                                </span>
                                                <Link to={`/room/${room.id}`}>
                                                    <button className="px-3 py-1 border border-blue-500 text-blue-500 rounded-md hover:bg-blue-50 text-sm">
                                                        Xem chi tiết
                                                    </button>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="flex justify-center mt-8">
                                <div className="flex gap-1">
                                    {[1, 2, 3, "...", 10].map((page, index) => (
                                        <button
                                            key={index}
                                            className="w-9 h-9 flex items-center justify-center border border-gray-300 rounded-md hover:bg-gray-100"
                                        >
                                            {page}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}

export default SearchPage
