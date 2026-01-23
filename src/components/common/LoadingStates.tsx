/**
 * @fileoverview Loading States Components
 * Reusable loading skeletons and spinners
 */

import React from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '../../lib/utils';

// ============================================================================
// SPINNER COMPONENT
// ============================================================================

interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

/**
 * Loading spinner with different sizes
 */
export const Spinner: React.FC<SpinnerProps> = ({ size = 'md', className }) => {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-6 w-6',
    lg: 'h-8 w-8',
    xl: 'h-12 w-12',
  };

  return (
    <Loader2 
      className={cn('animate-spin text-blue-600', sizeClasses[size], className)} 
    />
  );
};

// ============================================================================
// SKELETON COMPONENTS
// ============================================================================

interface SkeletonProps {
  className?: string;
}

/**
 * Base skeleton component
 */
export const Skeleton: React.FC<SkeletonProps> = ({ className }) => {
  return (
    <div 
      className={cn('animate-pulse bg-gray-200 rounded', className)} 
    />
  );
};

/**
 * Card skeleton
 */
export const CardSkeleton: React.FC = () => {
  return (
    <div className="border border-gray-200 rounded-lg p-6 space-y-4">
      <div className="flex items-center gap-4">
        <Skeleton className="h-12 w-12 rounded-lg" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-3 w-1/2" />
        </div>
      </div>
      <div className="space-y-2">
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-5/6" />
      </div>
      <div className="flex gap-2 pt-2">
        <Skeleton className="h-8 w-24" />
        <Skeleton className="h-8 w-24" />
      </div>
    </div>
  );
};

/**
 * Table skeleton
 */
export const TableSkeleton: React.FC<{ rows?: number }> = ({ rows = 5 }) => {
  return (
    <div className="space-y-3">
      {Array.from({ length: rows }).map((_, index) => (
        <div key={index} className="flex gap-4 items-center">
          <Skeleton className="h-10 w-10 rounded" />
          <Skeleton className="h-10 flex-1" />
          <Skeleton className="h-10 w-24" />
          <Skeleton className="h-10 w-32" />
        </div>
      ))}
    </div>
  );
};

/**
 * List skeleton
 */
export const ListSkeleton: React.FC<{ items?: number }> = ({ items = 3 }) => {
  return (
    <div className="space-y-4">
      {Array.from({ length: items }).map((_, index) => (
        <CardSkeleton key={index} />
      ))}
    </div>
  );
};

// ============================================================================
// FULL PAGE LOADER
// ============================================================================

interface FullPageLoaderProps {
  message?: string;
}

/**
 * Full page loading state
 */
export const FullPageLoader: React.FC<FullPageLoaderProps> = ({ 
  message = 'Loading...' 
}) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
      <Spinner size="xl" />
      <p className="mt-4 text-gray-600 font-medium">{message}</p>
    </div>
  );
};

// ============================================================================
// INLINE LOADER
// ============================================================================

interface InlineLoaderProps {
  message?: string;
  className?: string;
}

/**
 * Inline loading state for cards/sections
 */
export const InlineLoader: React.FC<InlineLoaderProps> = ({ 
  message = 'Loading...', 
  className 
}) => {
  return (
    <div className={cn('flex flex-col items-center justify-center py-12', className)}>
      <Spinner size="lg" />
      <p className="mt-3 text-gray-600">{message}</p>
    </div>
  );
};

// ============================================================================
// BUTTON LOADER
// ============================================================================

interface ButtonLoaderProps {
  loading?: boolean;
  children: React.ReactNode;
  loadingText?: string;
}

/**
 * Button with loading state
 */
export const ButtonLoader: React.FC<ButtonLoaderProps> = ({ 
  loading, 
  children, 
  loadingText 
}) => {
  if (loading) {
    return (
      <>
        <Spinner size="sm" className="mr-2" />
        {loadingText || children}
      </>
    );
  }

  return <>{children}</>;
};
