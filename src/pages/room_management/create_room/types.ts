export interface RoomType {
  roomTypeId: string;
  name: string;
  description: string;
}

export interface Province {
  code: string;
  name: string;
  nameEn: string;
  fullName: string;
  fullNameEn: string;
  codeName: string;
}

export interface District {
  code: string;
  name: string;
  nameEn: string;
  fullName: string;
  fullNameEn: string;
  codeName: string;
  provinceCode: string;
  provinceName: string;
}

export interface Ward {
  code: string;
  name: string;
  nameEn: string;
  fullName: string;
  fullNameEn: string;
  codeName: string;
  districtCode: string;
  districtName: string;
}

export interface CreateRoomData {
  RoomTypeId: string;
  Title: string;
  Description: string;
  Price: number;
  Area: number;
  Address: string;
  WardId: string;
  Latitude?: number | null;
  Longitude?: number | null;
  AmenityNames: string[];
  AmenityDescriptions: string[];
  Images: boolean[];
  Files: File[];
}

export interface RoomImage {
  imageId?: string
  imageUrl: string
  isMain?: boolean
}

export interface RoomAmenity {
  amenityId?: string
  name: string
  description: string
}

export interface Room {
  roomId: string
  roomTypeId: string
  title: string
  description: string
  price: number
  area: number
  address: string
  wardId: string
  ownerId: string
  status?: string
  flagActive: boolean
  flagPriority: boolean
  roomImages: RoomImage[]
  roomAmenities: RoomAmenity[]
  roomType?: RoomType
}

export interface SearchParams {
  pageNumber?: number
  pageSize?: number
  minPrice?: number
  maxPrice?: number
  district?: string
  roomTypeId?: string
  title?: string
}

export interface SearchResponse {
  rooms: Room[]
  totalCount: number
  totalPages: number
  pageNumber: number
  pageSize: number
}
