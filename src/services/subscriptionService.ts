import instance from '../components/interceptor/axiosInstance';

export interface SubscriptionResponse {
  success: boolean;
  message: string;
  data: {
    subscriptionId: string;
    packageId: string;
    packageName: string;
    amount: number;
    checkoutUrl: string;
    paymentId: string;
    status: string;
    createdAt: string;
  };
  errors: string[];
}

export interface SubscriptionRequest {
  packageId: string;
}

export interface PaymentHistoryItem {
  paymentId: string;
  subscriptionId: string;
  packageId: string;
  userName: string;
  packageName: string;
  amount: number;
  paymentMethod: string;
  status: string;
  description: string;
  createdAt: string;
  createdBy: string;
}

export interface PaymentHistoryResponse {
  success: boolean;
  message: string;
  data: {
    items: PaymentHistoryItem[];
    totalCount: number;
    pageNumber: number;
    pageSize: number;
    totalPages: number;
  };
  errors: string[];
}

export const SubscriptionService = {
  register: async (request: SubscriptionRequest): Promise<SubscriptionResponse> => {
    try {
      const response = await instance.post('/Subscription/register', request);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  getCurrentSubscription: async (): Promise<SubscriptionResponse> => {
    try {
      const response = await instance.get('/Subscription/current');
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  getPaymentHistory: async (pageNumber: number, pageSize: number): Promise<PaymentHistoryResponse> => {
    try {
      const response = await instance.get('/Subscription/payments', {
        params: { pageNumber, pageSize }
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }
}; 