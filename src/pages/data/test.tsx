
export const occupancyOptions = [
    { value: "1", label: "1 người" },
    { value: "2", label: "2 người" },
    { value: "3", label: "3 người" },
    { value: "4", label: "4 người" },
    { value: "5+", label: "5+ người" },
];
export interface Rental {
    id: string;
    title: string;
    description: string;
    price: number;
    address: string;
    district: string;
    city: string;
    area: number; // square meters
    images: string[];
    amenities: string[];
    roomType: string;
    availableFrom: string;
    landlord: {
        name: string;
        phone: string;
        avatar?: string;
        isOnline?: boolean;
    };
    createdAt: string;
    updatedAt: string;
    isFeatured?: boolean;
    rating?: number;
    reviewCount?: number;
    latitude?: number;
    longitude?: number;
    maxOccupancy?: number;
}

export interface RentalFilter {
    query?: string;
    priceMin?: number;
    priceMax?: number;
    areaMin?: number;
    areaMax?: number;
    roomType?: string[];
    amenities?: string[];
    district?: string[];
    city?: string;
    location?: string[];
    occupancy?: string;
}

export const sampleRentals: Rental[] = [
    {
        id: "1",
        title: "Phòng trọ cao cấp gần đại học Bách Khoa",
        description:
            "Phòng trọ mới xây, đầy đủ nội thất, có ban công, cửa sổ thoáng mát. Khu vực an ninh, gần chợ, siêu thị và các tiện ích khác. Giờ giấc tự do, có chỗ để xe rộng rãi.",
        price: 3500000,
        address: "123 Lê Văn Việt, Phường Hiệp Phú",
        district: "Quận 9",
        city: "TP. Hồ Chí Minh",
        area: 25,
        images: [
            "https://placehold.co/600x400/15b9aa/FFF?text=Phòng+trọ+1",
            "https://placehold.co/600x400/15b9aa/FFF?text=Phòng+trọ+1+nội+thất",
            "https://placehold.co/600x400/15b9aa/FFF?text=Phòng+trọ+1+toilet",
        ],
        amenities: [
            "Máy lạnh",
            "Tủ lạnh",
            "Wifi",
            "Giường",
            "Tủ quần áo",
            "Nhà vệ sinh riêng",
        ],
        roomType: "Phòng trọ",
        availableFrom: "2023-10-15",
        landlord: {
            name: "Nguyễn Văn A",
            phone: "0901234567",
            avatar: "https://placehold.co/100x100/15b9aa/FFF?text=NVA",
            isOnline: true,
        },
        createdAt: "2023-10-01T08:00:00Z",
        updatedAt: "2023-10-02T10:30:00Z",
        isFeatured: true,
        rating: 4.5,
        reviewCount: 12,
        latitude: 10.8308,
        longitude: 106.7634,
        maxOccupancy: 2,
    },
    {
        id: "2",
        title: "Căn hộ mini full nội thất Quận 7",
        description:
            "Căn hộ mini đầy đủ tiện nghi, nội thất cao cấp, thiết kế hiện đại. Khu vực an ninh 24/7, có hầm để xe, gần trung tâm thương mại, siêu thị và các tiện ích khác.",
        price: 5500000,
        address: "456 Nguyễn Thị Thập, Phường Tân Phú",
        district: "Quận 7",
        city: "TP. Hồ Chí Minh",
        area: 35,
        images: [
            "https://placehold.co/600x400/15b9aa/FFF?text=Căn+hộ+2",
            "https://placehold.co/600x400/15b9aa/FFF?text=Căn+hộ+2+phòng+khách",
            "https://placehold.co/600x400/15b9aa/FFF?text=Căn+hộ+2+phòng+ngủ",
        ],
        amenities: [
            "Máy lạnh",
            "Tủ lạnh",
            "Wifi",
            "Giường",
            "Tủ quần áo",
            "Nhà vệ sinh riêng",
            "Bếp",
            "Tivi",
            "Máy giặt",
        ],
        roomType: "Căn hộ mini",
        availableFrom: "2023-10-10",
        landlord: {
            name: "Trần Thị B",
            phone: "0909876543",
            avatar: "https://placehold.co/100x100/15b9aa/FFF?text=TTB",
            isOnline: false,
        },
        createdAt: "2023-09-28T09:15:00Z",
        updatedAt: "2023-09-30T14:20:00Z",
        isFeatured: true,
        rating: 4.8,
        reviewCount: 24,
        latitude: 10.7308,
        longitude: 106.722,
        maxOccupancy: 3,
    },
    {
        id: "3",
        title: "Phòng trọ sinh viên gần ĐHQG",
        description:
            "Phòng trọ dành cho sinh viên, giá rẻ, đầy đủ tiện nghi cơ bản. Khu vực an ninh, gần trường đại học, chợ và các tiện ích khác.",
        price: 2000000,
        address: "789 Khu phố 6, Phường Linh Trung",
        district: "Thủ Đức",
        city: "TP. Hồ Chí Minh",
        area: 20,
        images: [
            "https://placehold.co/600x400/15b9aa/FFF?text=Phòng+trọ+3",
            "https://placehold.co/600x400/15b9aa/FFF?text=Phòng+trọ+3+nội+thất",
        ],
        amenities: ["Quạt", "Wifi", "Giường", "Tủ quần áo", "Nhà vệ sinh chung"],
        roomType: "Phòng trọ",
        availableFrom: "2023-10-05",
        landlord: {
            name: "Lê Văn C",
            phone: "0908765432",
            avatar: "https://placehold.co/100x100/15b9aa/FFF?text=LVC",
            isOnline: true,
        },
        createdAt: "2023-09-25T10:00:00Z",
        updatedAt: "2023-09-26T11:45:00Z",
        rating: 4.0,
        reviewCount: 8,
        latitude: 10.87,
        longitude: 106.803,
        maxOccupancy: 1,
    },
    {
        id: "4",
        title: "Nhà nguyên căn cho thuê Quận 1",
        description:
            "Nhà nguyên căn 1 trệt 1 lầu, đầy đủ nội thất, thiết kế hiện đại. Khu vực trung tâm, thuận tiện di chuyển, gần các tiện ích, trường học, bệnh viện.",
        price: 15000000,
        address: "101 Cô Giang, Phường Cầu Ông Lãnh",
        district: "Quận 1",
        city: "TP. Hồ Chí Minh",
        area: 80,
        images: [
            "https://placehold.co/600x400/15b9aa/FFF?text=Nhà+nguyên+căn+4",
            "https://placehold.co/600x400/15b9aa/FFF?text=Nhà+nguyên+căn+4+phòng+khách",
            "https://placehold.co/600x400/15b9aa/FFF?text=Nhà+nguyên+căn+4+phòng+ngủ",
        ],
        amenities: [
            "Máy lạnh",
            "Tủ lạnh",
            "Wifi",
            "Giường",
            "Tủ quần áo",
            "Nhà vệ sinh riêng",
            "Bếp",
            "Tivi",
            "Máy giặt",
            "Sân vườn",
            "Chỗ để xe",
        ],
        roomType: "Nhà nguyên căn",
        availableFrom: "2023-11-01",
        landlord: {
            name: "Phạm Thị D",
            phone: "0907654321",
            avatar: "https://placehold.co/100x100/15b9aa/FFF?text=PTD",
            isOnline: true,
        },
        createdAt: "2023-10-02T13:30:00Z",
        updatedAt: "2023-10-03T09:15:00Z",
        isFeatured: true,
        rating: 4.9,
        reviewCount: 35,
        latitude: 10.7769,
        longitude: 106.7009,
        maxOccupancy: 4,
    },
    {
        id: "5",
        title: "CHDV khu Phan Xích Long giá rẻ",
        description:
            "Căn hộ dịch vụ cao cấp, đầy đủ nội thất, thiết kế hiện đại. Khu vực an ninh 24/7, có người dọn phòng hàng tuần, free nước, rác.",
        price: 7000000,
        address: "202 Phan Xích Long, Phường 2",
        district: "Phú Nhuận",
        city: "TP. Hồ Chí Minh",
        area: 40,
        images: [
            "https://placehold.co/600x400/15b9aa/FFF?text=CHDV+5",
            "https://placehold.co/600x400/15b9aa/FFF?text=CHDV+5+phòng+khách",
            "https://placehold.co/600x400/15b9aa/FFF?text=CHDV+5+phòng+ngủ",
        ],
        amenities: [
            "Máy lạnh",
            "Tủ lạnh",
            "Wifi",
            "Giường",
            "Tủ quần áo",
            "Nhà vệ sinh riêng",
            "Bếp",
            "Tivi",
            "Máy giặt",
            "Dọn phòng",
        ],
        roomType: "Căn hộ dịch vụ",
        availableFrom: "2023-10-20",
        landlord: {
            name: "Hoàng Văn E",
            phone: "0906543210",
            avatar: "https://placehold.co/100x100/15b9aa/FFF?text=HVE",
            isOnline: false,
        },
        createdAt: "2023-09-30T15:45:00Z",
        updatedAt: "2023-10-01T08:30:00Z",
        rating: 4.7,
        reviewCount: 19,
        latitude: 10.7891,
        longitude: 106.6764,
        maxOccupancy: 2,
    },
    {
        id: "6",
        title: "Phòng trọ mới xây khu Bình Thạnh",
        description:
            "Phòng trọ mới xây, sạch sẽ, thoáng mát, có gác lửng, cửa sổ. Khu vực an ninh, gần chợ, siêu thị và các tiện ích khác.",
        price: 3200000,
        address: "303 Xô Viết Nghệ Tĩnh, Phường 25",
        district: "Bình Thạnh",
        city: "TP. Hồ Chí Minh",
        area: 28,
        images: [
            "https://placehold.co/600x400/15b9aa/FFF?text=Phòng+trọ+6",
            "https://placehold.co/600x400/15b9aa/FFF?text=Phòng+trọ+6+nội+thất",
        ],
        amenities: [
            "Máy lạnh",
            "Wifi",
            "Giường",
            "Tủ quần áo",
            "Nhà vệ sinh riêng",
            "Gác lửng",
        ],
        roomType: "Phòng trọ",
        availableFrom: "2023-10-12",
        landlord: {
            name: "Nguyễn Thị F",
            phone: "0905432109",
            avatar: "https://placehold.co/100x100/15b9aa/FFF?text=NTF",
            isOnline: true,
        },
        createdAt: "2023-09-29T11:20:00Z",
        updatedAt: "2023-10-01T09:10:00Z",
        rating: 4.2,
        reviewCount: 5,
        latitude: 10.8062,
        longitude: 106.7151,
        maxOccupancy: 2,
    },
];

export const districts = [
    "Quận 1",
    "Quận 2",
    "Quận 3",
    "Quận 4",
    "Quận 5",
    "Quận 6",
    "Quận 7",
    "Quận 8",
    "Quận 9",
    "Quận 10",
    "Quận 11",
    "Quận 12",
    "Bình Thạnh",
    "Phú Nhuận",
    "Tân Bình",
    "Tân Phú",
    "Bình Tân",
    "Thủ Đức",
];

export const amenities = [
    "Máy lạnh",
    "Tủ lạnh",
    "Wifi",
    "Giường",
    "Tủ quần áo",
    "Nhà vệ sinh riêng",
    "Bếp",
    "Tivi",
    "Máy giặt",
    "Gác lửng"
];

