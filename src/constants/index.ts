/**
 * @fileoverview Application-wide constants and configuration
 * Centralized configuration for maintainability and consistency
 */

// ============================================================================
// API CONFIGURATION
// ============================================================================

export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  SOCKET_URL: import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000',
  TIMEOUT: 15000, // 15 seconds
  RETRY_ATTEMPTS: 3,
  RETRY_DELAY: 1000, // 1 second
} as const;

// ============================================================================
// STORAGE KEYS
// ============================================================================

export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'annsetu_access',
  REFRESH_TOKEN: 'annsetu_refresh',
  USER_DATA: 'annSetu_user',
  CSRF_TOKEN: 'annsetu_csrf',
  THEME: 'annsetu_theme',
} as const;

// ============================================================================
// AUTHENTICATION
// ============================================================================

export const AUTH_CONFIG = {
  TOKEN_REFRESH_THRESHOLD: 5 * 60 * 1000, // 5 minutes before expiry
  OTP_LENGTH: 6,
  OTP_RESEND_COOLDOWN: 60, // seconds
  MAX_OTP_ATTEMPTS: 3,
} as const;

// ============================================================================
// UI CONSTANTS
// ============================================================================

export const UI_CONFIG = {
  TOAST_DURATION: 5000, // 5 seconds
  DEBOUNCE_DELAY: 300, // milliseconds
  ANIMATION_DURATION: 200, // milliseconds
  PAGINATION_PAGE_SIZE: 20,
  MAX_FILE_SIZE: 5 * 1024 * 1024, // 5MB
} as const;

// ============================================================================
// DONATION STATUS
// ============================================================================

export const DONATION_STATUS = {
  PENDING: 'pending',
  ASSIGNED: 'assigned',
  PICKED_UP: 'picked_up',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
} as const;

export type DonationStatus = typeof DONATION_STATUS[keyof typeof DONATION_STATUS];

export const DONATION_STATUS_LABELS: Record<DonationStatus, string> = {
  [DONATION_STATUS.PENDING]: 'Pending',
  [DONATION_STATUS.ASSIGNED]: 'Assigned',
  [DONATION_STATUS.PICKED_UP]: 'Picked Up',
  [DONATION_STATUS.DELIVERED]: 'Delivered',
  [DONATION_STATUS.CANCELLED]: 'Cancelled',
} as const;

export const DONATION_STATUS_COLORS: Record<DonationStatus, string> = {
  [DONATION_STATUS.PENDING]: 'bg-yellow-500/20 text-yellow-400',
  [DONATION_STATUS.ASSIGNED]: 'bg-blue-500/20 text-blue-400',
  [DONATION_STATUS.PICKED_UP]: 'bg-purple-100 text-purple-800',
  [DONATION_STATUS.DELIVERED]: 'bg-green-500/20 text-green-400',
  [DONATION_STATUS.CANCELLED]: 'bg-red-100 text-red-800',
} as const;

// ============================================================================
// ISSUE STATUS
// ============================================================================

export const ISSUE_STATUS = {
  OPEN: 'open',
  IN_PROGRESS: 'in_progress',
  RESOLVED: 'resolved',
} as const;

export type IssueStatus = typeof ISSUE_STATUS[keyof typeof ISSUE_STATUS];

export const ISSUE_CATEGORIES = {
  FOOD_QUALITY: 'food_quality',
  LATE_DELIVERY: 'late_delivery',
  INCORRECT_QUANTITY: 'incorrect_quantity',
  MISSING_ITEMS: 'missing_items',
  OTHER: 'other',
} as const;

export type IssueCategory = typeof ISSUE_CATEGORIES[keyof typeof ISSUE_CATEGORIES];

// ============================================================================
// USER ROLES
// ============================================================================

export const USER_ROLES = {
  ADMIN: 'admin',
  DONOR: 'donor',
  RECEIVER: 'receiver',
  VOLUNTEER: 'volunteer',
  WAREHOUSE: 'warehouse',
} as const;

export type UserRole = typeof USER_ROLES[keyof typeof USER_ROLES];

export const USER_ROLE_LABELS: Record<UserRole, string> = {
  [USER_ROLES.ADMIN]: 'Administrator',
  [USER_ROLES.DONOR]: 'Donor',
  [USER_ROLES.RECEIVER]: 'Receiver',
  [USER_ROLES.VOLUNTEER]: 'Volunteer',
  [USER_ROLES.WAREHOUSE]: 'Warehouse Manager',
} as const;

// ============================================================================
// INVENTORY STATUS
// ============================================================================

export const INVENTORY_STATUS = {
  PENDING: 'pending',
  ACCEPTED: 'accepted',
  REJECTED: 'rejected',
  DISPATCHED: 'dispatched',
} as const;

export type InventoryStatus = typeof INVENTORY_STATUS[keyof typeof INVENTORY_STATUS];

// ============================================================================
// VALIDATION RULES
// ============================================================================

export const VALIDATION_RULES = {
  PHONE: {
    MIN_LENGTH: 10,
    MAX_LENGTH: 15,
    PATTERN: /^[0-9]+$/,
  },
  NAME: {
    MIN_LENGTH: 2,
    MAX_LENGTH: 50,
    PATTERN: /^[a-zA-Z\s]+$/,
  },
  OTP: {
    LENGTH: 6,
    PATTERN: /^[0-9]{6}$/,
  },
  QUANTITY: {
    MIN: 1,
    MAX: 10000,
  },
} as const;

// ============================================================================
// ERROR MESSAGES
// ============================================================================

export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection and try again.',
  UNAUTHORIZED: 'Your session has expired. Please login again.',
  FORBIDDEN: 'You do not have permission to perform this action.',
  NOT_FOUND: 'The requested resource was not found.',
  SERVER_ERROR: 'Something went wrong on our end. Please try again later.',
  VALIDATION_ERROR: 'Please check your input and try again.',
  TIMEOUT: 'Request timed out. Please try again.',
  UNKNOWN: 'An unexpected error occurred. Please try again.',
} as const;

// ============================================================================
// SUCCESS MESSAGES
// ============================================================================

export const SUCCESS_MESSAGES = {
  OTP_SENT: 'OTP sent successfully! Please check your phone.',
  LOGIN_SUCCESS: 'Welcome back! Login successful.',
  ROLE_SELECTED: 'Role selected successfully!',
  DONATION_CREATED: 'Donation created successfully!',
  FOOD_REQUESTED: 'Food requested successfully!',
  ISSUE_REPORTED: 'Issue reported successfully! We will look into it.',
  PROFILE_UPDATED: 'Profile updated successfully!',
  LOGOUT: 'Logged out successfully!',
} as const;

// ============================================================================
// ROUTES
// ============================================================================

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  ROLE_SELECTION: '/role-selection',
  ADMIN_DASHBOARD: '/admin/dashboard',
  DONOR_DASHBOARD: '/donor/dashboard',
  RECEIVER_DASHBOARD: '/receiver/dashboard',
  VOLUNTEER_DASHBOARD: '/volunteer/dashboard',
  WAREHOUSE_DASHBOARD: '/warehouse/dashboard',
  USER_DASHBOARD: '/user/dashboard',
} as const;

// ============================================================================
// FEATURE FLAGS
// ============================================================================

export const FEATURE_FLAGS = {
  ENABLE_CERTIFICATES: true,
  ENABLE_REWARDS: true,
  ENABLE_TRACKING: true,
  ENABLE_CHAT: false, // Future feature
  ENABLE_NOTIFICATIONS: true,
  ENABLE_ANALYTICS: true,
} as const;

// ============================================================================
// IMPACT SCORE CALCULATION
// ============================================================================

export const IMPACT_SCORE = {
  PER_DONATION: 15,
  PER_REQUEST_FULFILLED: 20,
  PER_VOLUNTEER_TASK: 10,
  PER_CERTIFICATE: 25,
} as const;
