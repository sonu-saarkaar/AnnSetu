/**
 * @fileoverview Shared TypeScript types and interfaces
 * Centralized type definitions for type safety across the application
 */

import { DONATION_STATUS, ISSUE_STATUS, USER_ROLES, INVENTORY_STATUS } from '../constants';

// ============================================================================
// API RESPONSE TYPES
// ============================================================================

/**
 * Standard API response wrapper
 */
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: {
    code: string;
    message: string;
    details?: any;
  };
}

/**
 * Paginated API response
 */
export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// ============================================================================
// DOMAIN MODELS
// ============================================================================

/**
 * User entity with strict typing
 */
export interface User {
  id: string;
  phone: string;
  name: string;
  role: typeof USER_ROLES[keyof typeof USER_ROLES];
  status: 'active' | 'inactive' | 'blocked';
  email?: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * Donation entity with complete type safety
 */
export interface Donation {
  id: string;
  foodType: string;
  quantity: string;
  expiryTime: string;
  pickupLocation: string;
  status: typeof DONATION_STATUS[keyof typeof DONATION_STATUS];
  pickupOTP?: string;
  dropOTP?: string;
  donorId: string;
  volunteerId?: string;
  receiverId?: string;
  createdAt: string;
  updatedAt?: string;
}

/**
 * Issue/complaint entity
 */
export interface Issue {
  id: string;
  userId: string;
  category: string;
  description: string;
  imageUrl?: string;
  status: typeof ISSUE_STATUS[keyof typeof ISSUE_STATUS];
  createdAt: string;
  resolvedAt?: string;
}

/**
 * Delivery task for volunteers
 */
export interface DeliveryTask {
  id: string;
  donationId: string;
  volunteerId: string;
  pickupLocation: string;
  dropLocation: string;
  pickupOTP: string;
  dropOTP: string;
  status: 'assigned' | 'picked_up' | 'delivered';
  foodDetails: string;
  createdAt: string;
}

/**
 * Food inventory item
 */
export interface FoodInventory {
  id: string;
  foodType: string;
  quantity: string;
  receivedAt: string;
  expiryTime: string;
  status: typeof INVENTORY_STATUS[keyof typeof INVENTORY_STATUS];
  source: string;
}

/**
 * Admin statistics
 */
export interface AdminStats {
  totalDonations: number;
  activeDonations: number;
  totalUsers: number;
  totalVolunteers: number;
  completedDeliveries: number;
  pendingRequests: number;
}

// ============================================================================
// AUTHENTICATION TYPES
// ============================================================================

/**
 * Authentication tokens
 */
export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

/**
 * Login response
 */
export interface LoginResponse {
  success: boolean;
  isNewUser: boolean;
  user: User;
  accessToken: string;
  refreshToken: string;
}

/**
 * OTP verification payload
 */
export interface OTPVerification {
  phone: string;
  otp: string;
}

/**
 * Role selection payload
 */
export interface RoleSelection {
  phone: string;
  role: User['role'];
  name?: string;
}

// ============================================================================
// FORM DATA TYPES
// ============================================================================

/**
 * Donation creation form
 */
export interface DonationFormData {
  foodType: string;
  quantity: string;
  expiryTime: string;
  pickupLocation: string;
}

/**
 * Issue report form
 */
export interface IssueFormData {
  category: string;
  description: string;
  imageUrl?: string;
}

/**
 * Profile update form
 */
export interface ProfileFormData {
  name: string;
  email?: string;
  phone: string;
}

// ============================================================================
// UI STATE TYPES
// ============================================================================

/**
 * Loading state for async operations
 */
export interface LoadingState {
  isLoading: boolean;
  error: string | null;
}

/**
 * Toast notification
 */
export interface Toast {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  duration?: number;
}

/**
 * Modal state
 */
export interface ModalState {
  isOpen: boolean;
  data?: any;
}

// ============================================================================
// SOCKET EVENT TYPES
// ============================================================================

/**
 * Real-time socket events
 */
export type SocketEvent = 
  | 'donation:created'
  | 'donation:assigned'
  | 'donation:picked_up'
  | 'donation:delivered'
  | 'task:assigned'
  | 'task:completed'
  | 'inventory:updated';

/**
 * Socket event payload
 */
export interface SocketEventPayload<T = any> {
  event: SocketEvent;
  data: T;
  timestamp: string;
}

// ============================================================================
// UTILITY TYPES
// ============================================================================

/**
 * Makes all properties required and non-nullable
 */
export type Required<T> = {
  [P in keyof T]-?: NonNullable<T[P]>;
};

/**
 * Extracts the type of array elements
 */
export type ArrayElement<T> = T extends (infer U)[] ? U : never;

/**
 * Makes properties K optional in T
 */
export type PartialBy<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

/**
 * Async function return type extractor
 */
export type AsyncReturnType<T extends (...args: any) => Promise<any>> = 
  T extends (...args: any) => Promise<infer R> ? R : any;

// ============================================================================
// VALIDATION TYPES
// ============================================================================

/**
 * Validation error
 */
export interface ValidationError {
  field: string;
  message: string;
  code?: string;
}

/**
 * Form validation result
 */
export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
}

// ============================================================================
// FILTER & SORT TYPES
// ============================================================================

/**
 * Sort direction
 */
export type SortDirection = 'asc' | 'desc';

/**
 * Sort configuration
 */
export interface SortConfig<T> {
  field: keyof T;
  direction: SortDirection;
}

/**
 * Filter configuration
 */
export interface FilterConfig<T> {
  field: keyof T;
  operator: 'eq' | 'ne' | 'gt' | 'gte' | 'lt' | 'lte' | 'in' | 'contains';
  value: any;
}

/**
 * Pagination configuration
 */
export interface PaginationConfig {
  page: number;
  pageSize: number;
}

// ============================================================================
// COMPONENT PROP TYPES
// ============================================================================

/**
 * Standard component props with children
 */
export interface ComponentProps {
  children?: React.ReactNode;
  className?: string;
}

/**
 * Async button props
 */
export interface AsyncButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
  loadingText?: string;
}

/**
 * Data table column definition
 */
export interface TableColumn<T> {
  key: keyof T | string;
  label: string;
  sortable?: boolean;
  render?: (value: any, item: T) => React.ReactNode;
}
