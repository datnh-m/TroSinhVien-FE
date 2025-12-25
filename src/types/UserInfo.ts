export interface UserInfo {
  id: string;
  user_name: string;
  email: string;
  role: string;
  [key: string]: any;
  permissions: string[];
}

export interface UserProfile {
  userName: string;
  fullName: string;
  email: string;
  phone: string;
  dob: string;
  wardId: string;
  mst: string;
  flagActive: boolean;
  flagAdmin: boolean;
  isEmailVerified: boolean;
  createdAt: string;
  updatedAt: string;
  avtImage: string;
}

export interface UpdateUserPayload {
  fullName: string;
  phone: string;
  dob: string;
  wardId: string;
  mst: string;
  avatar?: File; // upload file
}
