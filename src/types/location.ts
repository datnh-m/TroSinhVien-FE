export interface Location {
  code: string;
  name: string;
  nameEn: string;
  fullName: string;
  fullNameEn: string;
  codeName: string;
  provinceCode?: string; // Có nếu là district
  provinceName?: string; // Có nếu là district
  districtCode?: string; // Có nếu là ward
  districtName?: string; // Có nếu là ward
}

export interface CascaderOption {
  label: string;
  value: string;
  isLeaf?: boolean;
  children?: CascaderOption[];
  loading?: boolean;
}
