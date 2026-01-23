import axios, { AxiosError } from 'axios';

export interface Donation {
  id: string;
  foodType: string;
  quantity: string;
  expiryTime: string;
  pickupLocation: string;
  status: 'pending' | 'assigned' | 'picked_up' | 'delivered' | 'cancelled';
  pickupOTP?: string;
  dropOTP?: string;
  donorId: string;
  volunteerId?: string;
  receiverId?: string;
  createdAt: string;
}

export interface Issue {
  id: string;
  userId: string;
  category: string;
  description: string;
  imageUrl?: string;
  status: 'open' | 'in_progress' | 'resolved';
  createdAt: string;
}

export interface DeliveryTask {
  id: string;
  donationId: string;
  pickupLocation: string;
  dropLocation: string;
  pickupOTP: string;
  dropOTP: string;
  status: 'assigned' | 'picked_up' | 'delivered';
  foodDetails: string;
}

export interface FoodInventory {
  id: string;
  foodType: string;
  quantity: string;
  receivedAt: string;
  expiryTime: string;
  status: 'pending' | 'accepted' | 'rejected' | 'dispatched';
  source: string;
}

export interface ApiUser {
  id: string;
  phone: string;
  name: string;
  role: 'admin' | 'donor' | 'receiver' | 'volunteer' | 'warehouse';
  status: string;
}

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const ACCESS_KEY = 'annsetu_access';
const REFRESH_KEY = 'annsetu_refresh';

const apiClient = axios.create({ baseURL: API_URL, withCredentials: true, timeout: 10000 });

// Store for CSRF token
let csrfToken: string | null = null;

const getStoredTokens = () => ({
  access: localStorage.getItem(ACCESS_KEY),
  refresh: localStorage.getItem(REFRESH_KEY),
});

const setStoredTokens = (access?: string, refresh?: string) => {
  if (access) localStorage.setItem(ACCESS_KEY, access);
  if (refresh) localStorage.setItem(REFRESH_KEY, refresh);
};

export const clearTokens = () => {
  localStorage.removeItem(ACCESS_KEY);
  localStorage.removeItem(REFRESH_KEY);
};

apiClient.interceptors.request.use((config) => {
  const { access } = getStoredTokens();
  if (access) config.headers.Authorization = `Bearer ${access}`;
  
  // Add CSRF token for state-changing requests
  if (['POST', 'PUT', 'DELETE', 'PATCH'].includes(config.method?.toUpperCase() || '')) {
    if (csrfToken) {
      config.headers['X-CSRF-Token'] = csrfToken;
    }
  }
  
  return config;
});

// Capture CSRF token from responses
apiClient.interceptors.response.use(
  (response) => {
    // Capture CSRF token from response if present
    const token = response.headers['x-csrf-token'] || response.data?.csrfToken;
    if (token) {
      csrfToken = token;
    }
    return response;
  },
  async (error) => {
    const original = error.config;
    if (error.response?.status === 401 && !original._retry) {
      original._retry = true;
      try {
        const { refresh } = getStoredTokens();
        if (!refresh) throw new Error('Missing refresh');
        const refreshRes = await axios.post(`${API_URL}/auth/refresh`, { refreshToken: refresh });
        setStoredTokens(refreshRes.data.accessToken, refreshRes.data.refreshToken);
        original.headers.Authorization = `Bearer ${refreshRes.data.accessToken}`;
        return apiClient(original);
      } catch (refreshErr) {
        clearTokens();
        return Promise.reject(refreshErr);
      }
    }
    return Promise.reject(error);
  }
);

const mapDonation = (d: any): Donation => ({
  id: d._id || d.id,
  foodType: d.foodType,
  quantity: d.quantity,
  expiryTime: d.expiryTime,
  pickupLocation: d.pickupLocation,
  status: d.status,
  pickupOTP: d.pickupOTP,
  dropOTP: d.dropOTP,
  donorId: d.donor,
  volunteerId: d.volunteer,
  receiverId: d.receiver,
  createdAt: d.createdAt,
});

const mapIssue = (i: any): Issue => ({
  id: i._id || i.id,
  userId: i.user,
  category: i.category,
  description: i.description,
  imageUrl: i.imageUrl,
  status: i.status,
  createdAt: i.createdAt,
});

const mapInventory = (item: any): FoodInventory => ({
  id: item._id || item.id,
  foodType: item.foodType,
  quantity: item.quantity,
  receivedAt: item.receivedAt || item.createdAt,
  expiryTime: item.expiryTime,
  status: item.status,
  source: item.source,
});

export const api = {
  // Auth
  sendOtp: async (phone: string) => {
    const res = await apiClient.post('/auth/send-otp', { phone });
    return res.data;
  },
  verifyOtp: async (phone: string, otp: string) => {
    const res = await apiClient.post('/auth/verify-otp', { phone, otp });
    setStoredTokens(res.data.accessToken, res.data.refreshToken);
    return res.data as { success: boolean; isNewUser: boolean; user: ApiUser; accessToken: string; refreshToken: string };
  },
  selectRole: async (phone: string, role: ApiUser['role'], name?: string) => {
    const res = await apiClient.post('/auth/select-role', { phone, role, name });
    setStoredTokens(res.data.accessToken, res.data.refreshToken);
    return res.data as { user: ApiUser; accessToken: string; refreshToken: string };
  },
  me: async () => {
    const res = await apiClient.get('/auth/me');
    return res.data.user as ApiUser;
  },
  logout: async () => {
    const { refresh } = getStoredTokens();
    await apiClient.post('/auth/logout', { refreshToken: refresh });
    clearTokens();
  },

  // Donations
  createDonation: async (data: Pick<Donation, 'foodType' | 'quantity' | 'expiryTime' | 'pickupLocation'>) => {
    const res = await apiClient.post('/donations', data);
    return mapDonation(res.data.donation);
  },
  getDonations: async (userId?: string) => {
    const res = await apiClient.get('/donations', { params: { donorId: userId } });
    return (res.data.donations || []).map(mapDonation);
  },
  getAvailableFood: async () => {
    const res = await apiClient.get('/donations/available');
    return (res.data.donations || []).map(mapDonation);
  },
  requestFood: async (donationId: string, receiverId: string) => {
    const res = await apiClient.post('/donations/request', { donationId, receiverId });
    return res.data as { dropOTP: string };
  },

  // Assignments
  getDeliveryTasks: async (volunteerId: string) => {
    const res = await apiClient.get('/assignments', { params: { volunteerId } });
    return (res.data.tasks || []).map((t: any) => ({
      id: t.id || t._id,
      donationId: t.donationId,
      pickupLocation: t.pickupLocation,
      dropLocation: t.dropLocation,
      pickupOTP: t.pickupOTP,
      dropOTP: t.dropOTP,
      status: t.status,
      foodDetails: t.foodDetails,
    }));
  },
  verifyPickupOTP: async (assignmentId: string, otp: string) => {
    await apiClient.post('/assignments/verify-pickup', { assignmentId, otp });
    return true;
  },
  verifyDropOTP: async (assignmentId: string, otp: string) => {
    await apiClient.post('/assignments/verify-drop', { assignmentId, otp });
    return true;
  },

  // Warehouse
  getInventory: async () => {
    const res = await apiClient.get('/inventory');
    return (res.data.items || []).map(mapInventory);
  },
  updateInventoryStatus: async (id: string, status: FoodInventory['status']) => {
    await apiClient.patch(`/inventory/${id}`, { status });
    return true;
  },

  // Issues
  createIssue: async (data: { category: string; description: string; imageUrl?: string }) => {
    const res = await apiClient.post('/issues', data);
    return mapIssue(res.data.issue);
  },
  getIssues: async () => {
    const res = await apiClient.get('/issues');
    return (res.data.issues || []).map(mapIssue);
  },

  // Admin
  getAdminStats: async () => {
    const res = await apiClient.get('/admin/stats');
    return res.data;
  },

  // Utils
  handleError: (error: unknown) => {
    if (axios.isAxiosError(error)) {
      const err = error as AxiosError<{ message?: string }>;
      return err.response?.data?.message || err.message;
    }
    return 'Something went wrong';
  },
};

export const tokens = { getStoredTokens, setStoredTokens };
