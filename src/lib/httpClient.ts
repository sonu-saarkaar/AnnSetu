/**
 * @fileoverview Enhanced API Service Layer
 * Elite-level HTTP client with retry logic, error handling, and type safety
 */

import axios, { AxiosInstance, AxiosRequestConfig, AxiosError } from 'axios';
import { API_CONFIG, STORAGE_KEYS } from '../constants';
import { parseError, withRetry, logError } from '../lib/errors';

// ============================================================================
// HTTP CLIENT SETUP
// ============================================================================

/**
 * Creates a configured Axios instance
 */
function createHttpClient(): AxiosInstance {
  const client = axios.create({
    baseURL: API_CONFIG.BASE_URL,
    timeout: API_CONFIG.TIMEOUT,
    withCredentials: true,
    headers: {
      'Content-Type': 'application/json',
    },
  });

  return client;
}

// ============================================================================
// TOKEN MANAGEMENT
// ============================================================================

/**
 * Token storage and retrieval
 */
export const tokenManager = {
  getAccessToken(): string | null {
    return localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
  },

  getRefreshToken(): string | null {
    return localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN);
  },

  setTokens(accessToken: string, refreshToken?: string): void {
    localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, accessToken);
    if (refreshToken) {
      localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, refreshToken);
    }
  },

  clearTokens(): void {
    localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
    localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
    localStorage.removeItem(STORAGE_KEYS.USER_DATA);
  },

  getCsrfToken(): string | null {
    return localStorage.getItem(STORAGE_KEYS.CSRF_TOKEN);
  },

  setCsrfToken(token: string): void {
    localStorage.setItem(STORAGE_KEYS.CSRF_TOKEN, token);
  },
};

// ============================================================================
// HTTP CLIENT WITH INTERCEPTORS
// ============================================================================

export class HttpClient {
  private client: AxiosInstance;
  private isRefreshing = false;
  private refreshSubscribers: Array<(token: string) => void> = [];

  constructor() {
    this.client = createHttpClient();
    this.setupInterceptors();
  }

  /**
   * Sets up request and response interceptors
   */
  private setupInterceptors(): void {
    // Request interceptor - add auth token
    this.client.interceptors.request.use(
      (config) => {
        const token = tokenManager.getAccessToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }

        // Add CSRF token for state-changing requests
        if (['POST', 'PUT', 'DELETE', 'PATCH'].includes(config.method?.toUpperCase() || '')) {
          const csrfToken = tokenManager.getCsrfToken();
          if (csrfToken) {
            config.headers['X-CSRF-Token'] = csrfToken;
          }
        }

        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor - handle token refresh
    this.client.interceptors.response.use(
      (response) => {
        // Capture CSRF token from response
        const csrfToken = response.headers['x-csrf-token'] || response.data?.csrfToken;
        if (csrfToken) {
          tokenManager.setCsrfToken(csrfToken);
        }
        return response;
      },
      async (error: AxiosError) => {
        const originalRequest: any = error.config;

        // Handle 401 errors - try to refresh token
        if (error.response?.status === 401 && !originalRequest._retry) {
          if (this.isRefreshing) {
            // Wait for the refresh to complete
            return new Promise((resolve) => {
              this.refreshSubscribers.push((token: string) => {
                originalRequest.headers.Authorization = `Bearer ${token}`;
                resolve(this.client(originalRequest));
              });
            });
          }

          originalRequest._retry = true;
          this.isRefreshing = true;

          try {
            const refreshToken = tokenManager.getRefreshToken();
            if (!refreshToken) {
              throw new Error('No refresh token available');
            }

            const response = await axios.post(`${API_CONFIG.BASE_URL}/auth/refresh`, {
              refreshToken,
            });

            const { accessToken, refreshToken: newRefreshToken } = response.data;
            tokenManager.setTokens(accessToken, newRefreshToken);

            // Notify all subscribers
            this.refreshSubscribers.forEach((callback) => callback(accessToken));
            this.refreshSubscribers = [];

            // Retry original request
            originalRequest.headers.Authorization = `Bearer ${accessToken}`;
            return this.client(originalRequest);
          } catch (refreshError) {
            // Refresh failed - clear tokens and redirect to login
            tokenManager.clearTokens();
            window.location.href = '/login';
            return Promise.reject(refreshError);
          } finally {
            this.isRefreshing = false;
          }
        }

        // Log and reject other errors
        const parsedError = parseError(error);
        logError(parsedError, {
          url: error.config?.url,
          method: error.config?.method,
        });

        return Promise.reject(error);
      }
    );
  }

  /**
   * GET request
   */
  async get<T = any>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.client.get<T>(url, config);
    return response.data;
  }

  /**
   * POST request
   */
  async post<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.client.post<T>(url, data, config);
    return response.data;
  }

  /**
   * PUT request
   */
  async put<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.client.put<T>(url, data, config);
    return response.data;
  }

  /**
   * PATCH request
   */
  async patch<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.client.patch<T>(url, data, config);
    return response.data;
  }

  /**
   * DELETE request
   */
  async delete<T = any>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.client.delete<T>(url, config);
    return response.data;
  }

  /**
   * GET request with retry
   */
  async getWithRetry<T = any>(url: string, config?: AxiosRequestConfig): Promise<T> {
    return withRetry(() => this.get<T>(url, config));
  }

  /**
   * POST request with retry
   */
  async postWithRetry<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    return withRetry(() => this.post<T>(url, data, config));
  }
}

// ============================================================================
// SINGLETON INSTANCE
// ============================================================================

/**
 * Global HTTP client instance
 */
export const httpClient = new HttpClient();

// Export token manager for backwards compatibility
export { tokenManager as tokens };
export const clearTokens = tokenManager.clearTokens;
export const getStoredTokens = () => ({
  access: tokenManager.getAccessToken(),
  refresh: tokenManager.getRefreshToken(),
});
export const setStoredTokens = tokenManager.setTokens;
