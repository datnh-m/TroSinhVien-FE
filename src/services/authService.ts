import axios from "axios";
import type {
  ForgotPasswordPayload,
  LoginPayload,
  ResetPasswordPayload,
} from "../types/auth-payload";

export const authService = {
  login: async (payload: LoginPayload) => {
    const response = await axios.post(`/api/Auth/login`, payload);
    return response.data;
  },

  forgotPassword: async (payload: ForgotPasswordPayload) => {
    const response = await axios.post(`/api/Auth/forgot-password`, payload);
    return response.data;
  },
  resetPassword: async (payload: ResetPasswordPayload) => {
    const response = await axios.post(`/api/Auth/reset-password`, payload);
    return response.data;
  },
};
