export interface RoomType {
  roomTypeId: string;
  name: string;
  description: string;
  flagActive: boolean;
}
export interface RoomImage {
  imageId: string;
  imageUrl: string;
  isMain: boolean;
}
export interface RoomAmenity {
  amenityId: string;
  name: string;
  description: string;
}
export interface Owner {
  ownerId: string;
  name: string;
  phone: string;
  avatar: string;
}
export interface Province {
  provinceId: string;
  name: string;
}

export interface District {
  districtId: string;
  name: string;
  province: Province;
}

export interface Ward {
  wardId: string;
  name: string;
  district: District;
}

export interface RoomSearchParams {
  pageNumber?: number;
  pageSize?: number;
  minPrice?: number;
  maxPrice?: number;
  district?: string;
  roomTypeId?: string;
  title?: string;
}
export interface PaginatedResponse<T> {
  items: T[];
  totalCount: number;
  pageNumber: number;
  pageSize: number;
  totalPages: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
}
export interface RoomDetail {
  roomId: number;
  roomTypeId: string;
  title: string;
  description: string;
  price: number;
  area: number;
  address: string;
  wardId: string;
  ownerId: string;
  status: string;
  flagActive: boolean;
  flagPriority: boolean;
  latitude: number;
  longitude: number;
  createdAt: string; // ISO Date string, parse to Date if needed
  updatedAt: string;
  roomImages: RoomImage[];
  roomAmenities: RoomAmenity[];
  ward: Ward;
  owner: Owner;
  roomType?: RoomType;
}
