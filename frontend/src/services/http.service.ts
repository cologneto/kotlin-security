/**
 * HTTP Client Service
 *
 * Abstraction layer for all HTTP communication using Axios.
 * Follows the Single Responsibility Principle and Dependency Inversion Principle.
 * Handles: interceptors, request/response transformation, error handling.
 *
 * @module services/http.service
 */

import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';
import { API_BASE_URL, HTTP_CONFIG, TOKEN_CONFIG } from '../config/api.config';
import { ApiResponse, ApiErrorResponse } from '../types';

class HttpService {
  private axiosInstance: AxiosInstance;
  private retryCount: Map<string, number> = new Map();

  constructor() {
    this.axiosInstance = axios.create({
      baseURL: API_BASE_URL,
      timeout: HTTP_CONFIG.TIMEOUT,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.setupInterceptors();
  }

  /**
   * Setup request and response interceptors
   * Request interceptor: Adds authentication token to headers
   * Response interceptor: Handles errors and token refresh
   */
  private setupInterceptors(): void {
    // Request interceptor: Add authorization token
    this.axiosInstance.interceptors.request.use(
      (config) => {
        const token = this.getToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Response interceptor: Handle errors and token expiration
    this.axiosInstance.interceptors.response.use(
      (response) => response,
      async (error) => {
        const config = error.config;

        // Handle 401 Unauthorized (token expired)
        if (error.response?.status === 401 && !config._retry) {
          config._retry = true;

          try {
            // Attempt to refresh token
            const newToken = await this.refreshToken();
            if (newToken) {
              this.setToken(newToken);
              config.headers.Authorization = `Bearer ${newToken}`;
              return this.axiosInstance(config);
            }
          } catch (refreshError) {
            // Token refresh failed, trigger logout
            this.handleUnauthorized();
            return Promise.reject(refreshError);
          }
        }

        return Promise.reject(this.handleError(error));
      }
    );
  }

  /**
   * Generic GET request
   */
  async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    try {
      const response = await this.axiosInstance.get<T>(url, config);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Generic POST request
   */
  async post<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    try {
      const response = await this.axiosInstance.post<T>(url, data, config);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Generic PUT request
   */
  async put<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    try {
      const response = await this.axiosInstance.put<T>(url, data, config);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Generic DELETE request
   */
  async delete<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    try {
      const response = await this.axiosInstance.delete<T>(url, config);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Generic PATCH request
   */
  async patch<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    try {
      const response = await this.axiosInstance.patch<T>(url, data, config);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Retrieve stored authentication token
   */
  private getToken(): string | null {
    return localStorage.getItem(TOKEN_CONFIG.TOKEN_KEY);
  }

  /**
   * Store authentication token
   */
  private setToken(token: string): void {
    localStorage.setItem(TOKEN_CONFIG.TOKEN_KEY, token);
  }

  /**
   * Refresh authentication token
   */
  private async refreshToken(): Promise<string | null> {
    try {
      const response = await this.axiosInstance.post<ApiResponse<any>>(
        '/auth/refresh'
      );
      if (response.data.data?.token) {
        return response.data.data.token;
      }
    } catch (error) {
      console.error('Token refresh failed:', error);
    }
    return null;
  }

  /**
   * Handle unauthorized access and trigger logout
   */
  private handleUnauthorized(): void {
    localStorage.removeItem(TOKEN_CONFIG.TOKEN_KEY);
    localStorage.removeItem(TOKEN_CONFIG.USER_KEY);
    window.location.href = '/login';
  }

  /**
   * Centralized error handling
   */
  private handleError(error: any): Error {
    if (axios.isAxiosError(error)) {
      const apiError = error.response?.data as ApiErrorResponse;

      // Handle specific HTTP error codes
      if (error.response?.status === 401) {
        return new Error('Unauthorized. Please login again.');
      } else if (error.response?.status === 403) {
        return new Error('Forbidden. You do not have permission to access this resource.');
      } else if (error.response?.status === 404) {
        return new Error('Resource not found.');
      } else if (error.response?.status === 422) {
        return new Error(apiError?.message || 'Validation error. Please check your input.');
      } else if (error.response?.status === 500) {
        return new Error('Server error. Please try again later.');
      } else if (error.response?.status) {
        return new Error(apiError?.message || `Error: ${error.response.status}`);
      } else if (error.request) {
        return new Error('No response from server. Please check your connection.');
      }
    }

    return error instanceof Error ? error : new Error('An unexpected error occurred.');
  }

  /**
   * Clear all stored tokens and user data
   */
  clearStorage(): void {
    localStorage.removeItem(TOKEN_CONFIG.TOKEN_KEY);
    localStorage.removeItem(TOKEN_CONFIG.USER_KEY);
  }
}

// Export singleton instance
export const httpService = new HttpService();

