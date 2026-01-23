/**
 * @fileoverview Zod validation schemas for runtime type safety
 * Provides validation for forms, API requests, and user input
 */

import { z } from 'zod';
import { VALIDATION_RULES, USER_ROLES, DONATION_STATUS, ISSUE_STATUS, INVENTORY_STATUS } from '../constants';

// ============================================================================
// AUTHENTICATION SCHEMAS
// ============================================================================

/**
 * Phone number validation schema
 */
export const phoneSchema = z
  .string()
  .min(VALIDATION_RULES.PHONE.MIN_LENGTH, 'Phone number must be at least 10 digits')
  .max(VALIDATION_RULES.PHONE.MAX_LENGTH, 'Phone number must be at most 15 digits')
  .regex(VALIDATION_RULES.PHONE.PATTERN, 'Phone number must contain only digits');

/**
 * OTP validation schema
 */
export const otpSchema = z
  .string()
  .length(VALIDATION_RULES.OTP.LENGTH, `OTP must be exactly ${VALIDATION_RULES.OTP.LENGTH} digits`)
  .regex(VALIDATION_RULES.OTP.PATTERN, 'OTP must contain only digits');

/**
 * Name validation schema
 */
export const nameSchema = z
  .string()
  .min(VALIDATION_RULES.NAME.MIN_LENGTH, 'Name must be at least 2 characters')
  .max(VALIDATION_RULES.NAME.MAX_LENGTH, 'Name must be at most 50 characters')
  .regex(VALIDATION_RULES.NAME.PATTERN, 'Name must contain only letters and spaces')
  .trim();

/**
 * User role validation schema
 */
export const userRoleSchema = z.enum([
  USER_ROLES.ADMIN,
  USER_ROLES.DONOR,
  USER_ROLES.RECEIVER,
  USER_ROLES.VOLUNTEER,
  USER_ROLES.WAREHOUSE,
]);

/**
 * Send OTP request schema
 */
export const sendOTPSchema = z.object({
  phone: phoneSchema,
});

/**
 * Verify OTP request schema
 */
export const verifyOTPSchema = z.object({
  phone: phoneSchema,
  otp: otpSchema,
});

/**
 * Role selection schema
 */
export const roleSelectionSchema = z.object({
  phone: phoneSchema,
  role: userRoleSchema,
  name: nameSchema.optional(),
});

// ============================================================================
// DONATION SCHEMAS
// ============================================================================

/**
 * Donation status validation
 */
export const donationStatusSchema = z.enum([
  DONATION_STATUS.PENDING,
  DONATION_STATUS.ASSIGNED,
  DONATION_STATUS.PICKED_UP,
  DONATION_STATUS.DELIVERED,
  DONATION_STATUS.CANCELLED,
]);

/**
 * Create donation schema
 */
export const createDonationSchema = z.object({
  foodType: z
    .string()
    .min(3, 'Food type must be at least 3 characters')
    .max(100, 'Food type must be at most 100 characters')
    .trim(),
  quantity: z
    .string()
    .min(1, 'Quantity is required')
    .max(50, 'Quantity description is too long')
    .trim(),
  expiryTime: z
    .string()
    .min(1, 'Expiry time is required')
    .max(50, 'Expiry time description is too long')
    .trim(),
  pickupLocation: z
    .string()
    .min(10, 'Pickup location must be at least 10 characters')
    .max(500, 'Pickup location is too long')
    .trim(),
});

/**
 * Request food schema
 */
export const requestFoodSchema = z.object({
  donationId: z.string().min(1, 'Donation ID is required'),
  receiverId: z.string().min(1, 'Receiver ID is required'),
});

/**
 * Verify OTP schemas for pickup/drop
 */
export const verifyPickupOTPSchema = z.object({
  assignmentId: z.string().min(1, 'Assignment ID is required'),
  otp: otpSchema,
});

export const verifyDropOTPSchema = z.object({
  assignmentId: z.string().min(1, 'Assignment ID is required'),
  otp: otpSchema,
});

// ============================================================================
// ISSUE SCHEMAS
// ============================================================================

/**
 * Issue status validation
 */
export const issueStatusSchema = z.enum([
  ISSUE_STATUS.OPEN,
  ISSUE_STATUS.IN_PROGRESS,
  ISSUE_STATUS.RESOLVED,
]);

/**
 * Issue category validation
 */
export const issueCategorySchema = z.enum([
  'food_quality',
  'late_delivery',
  'incorrect_quantity',
  'missing_items',
  'other',
]);

/**
 * Create issue schema
 */
export const createIssueSchema = z.object({
  category: issueCategorySchema,
  description: z
    .string()
    .min(10, 'Description must be at least 10 characters')
    .max(1000, 'Description is too long')
    .trim(),
  imageUrl: z.string().url('Invalid image URL').optional(),
});

// ============================================================================
// INVENTORY SCHEMAS
// ============================================================================

/**
 * Inventory status validation
 */
export const inventoryStatusSchema = z.enum([
  INVENTORY_STATUS.PENDING,
  INVENTORY_STATUS.ACCEPTED,
  INVENTORY_STATUS.REJECTED,
  INVENTORY_STATUS.DISPATCHED,
]);

/**
 * Update inventory status schema
 */
export const updateInventoryStatusSchema = z.object({
  id: z.string().min(1, 'Inventory ID is required'),
  status: inventoryStatusSchema,
});

// ============================================================================
// PROFILE SCHEMAS
// ============================================================================

/**
 * Update profile schema
 */
export const updateProfileSchema = z.object({
  name: nameSchema,
  email: z.string().email('Invalid email address').optional(),
  phone: phoneSchema.optional(),
});

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Validates data against a Zod schema
 * @param schema - Zod schema to validate against
 * @param data - Data to validate
 * @returns Validation result with parsed data or errors
 */
export function validateSchema<T>(
  schema: z.ZodSchema<T>,
  data: unknown
): { success: true; data: T } | { success: false; errors: Array<{ field: string; message: string }> } {
  try {
    const result = schema.parse(data);
    return { success: true, data: result };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return {
        success: false,
        errors: error.errors.map((err) => ({
          field: err.path.join('.'),
          message: err.message,
        })),
      };
    }
    return {
      success: false,
      errors: [{ field: 'unknown', message: 'Validation failed' }],
    };
  }
}

/**
 * Safe parse wrapper for async validation
 * @param schema - Zod schema
 * @param data - Data to validate
 */
export async function validateSchemaAsync<T>(
  schema: z.ZodSchema<T>,
  data: unknown
): Promise<{ success: true; data: T } | { success: false; errors: Array<{ field: string; message: string }> }> {
  try {
    const result = await schema.parseAsync(data);
    return { success: true, data: result };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return {
        success: false,
        errors: error.errors.map((err) => ({
          field: err.path.join('.'),
          message: err.message,
        })),
      };
    }
    return {
      success: false,
      errors: [{ field: 'unknown', message: 'Validation failed' }],
    };
  }
}

// ============================================================================
// TYPE INFERENCE
// ============================================================================

// Infer TypeScript types from schemas
export type SendOTPInput = z.infer<typeof sendOTPSchema>;
export type VerifyOTPInput = z.infer<typeof verifyOTPSchema>;
export type RoleSelectionInput = z.infer<typeof roleSelectionSchema>;
export type CreateDonationInput = z.infer<typeof createDonationSchema>;
export type RequestFoodInput = z.infer<typeof requestFoodSchema>;
export type CreateIssueInput = z.infer<typeof createIssueSchema>;
export type UpdateInventoryStatusInput = z.infer<typeof updateInventoryStatusSchema>;
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
