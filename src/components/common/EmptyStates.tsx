/**
 * @fileoverview Empty State Components
 * Graceful empty states for better UX
 */

import React from 'react';
import { LucideIcon, Package, FileQuestion, Search, AlertCircle, Inbox } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { cn } from '../../lib/utils';

// ============================================================================
// BASE EMPTY STATE
// ============================================================================

interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
}

/**
 * Base empty state component
 */
export const EmptyState: React.FC<EmptyStateProps> = ({
  icon: Icon = Inbox,
  title,
  description,
  action,
  className,
}) => {
  return (
    <Card className={cn('border-dashed border-2', className)}>
      <CardContent className="flex flex-col items-center justify-center py-16 px-4 text-center">
        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
          <Icon className="h-10 w-10 text-gray-400" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
        {description && (
          <p className="text-gray-600 max-w-md mb-6">{description}</p>
        )}
        {action && (
          <Button onClick={action.onClick}>
            {action.label}
          </Button>
        )}
      </CardContent>
    </Card>
  );
};

// ============================================================================
// SPECIALIZED EMPTY STATES
// ============================================================================

/**
 * No donations found
 */
export const NoDonations: React.FC<{ onCreateDonation?: () => void }> = ({ onCreateDonation }) => {
  return (
    <EmptyState
      icon={Package}
      title="No donations yet"
      description="Start making an impact by creating your first donation"
      action={onCreateDonation ? {
        label: 'Create Donation',
        onClick: onCreateDonation,
      } : undefined}
    />
  );
};

/**
 * No requests found
 */
export const NoRequests: React.FC = () => {
  return (
    <EmptyState
      icon={Inbox}
      title="No requests yet"
      description="Check back later for available food requests"
    />
  );
};

/**
 * No search results
 */
export const NoSearchResults: React.FC<{ query?: string; onClearSearch?: () => void }> = ({ 
  query, 
  onClearSearch 
}) => {
  return (
    <EmptyState
      icon={Search}
      title="No results found"
      description={query ? `No results for "${query}". Try a different search term.` : 'Try adjusting your search criteria'}
      action={onClearSearch ? {
        label: 'Clear Search',
        onClick: onClearSearch,
      } : undefined}
    />
  );
};

/**
 * Data not found
 */
export const DataNotFound: React.FC<{ message?: string }> = ({ message }) => {
  return (
    <EmptyState
      icon={FileQuestion}
      title="Data Not Found"
      description={message || 'The requested data could not be found'}
    />
  );
};

/**
 * Error state
 */
export const ErrorState: React.FC<{ 
  title?: string; 
  message?: string; 
  onRetry?: () => void; 
}> = ({ 
  title = 'Something went wrong',
  message = 'An error occurred while loading data',
  onRetry 
}) => {
  return (
    <EmptyState
      icon={AlertCircle}
      title={title}
      description={message}
      action={onRetry ? {
        label: 'Try Again',
        onClick: onRetry,
      } : undefined}
    />
  );
};

/**
 * No items in category
 */
export const NoItems: React.FC<{ 
  itemName: string; 
  onAdd?: () => void; 
  addButtonText?: string;
}> = ({ 
  itemName, 
  onAdd, 
  addButtonText 
}) => {
  return (
    <EmptyState
      icon={Inbox}
      title={`No ${itemName} found`}
      description={`You haven't added any ${itemName} yet`}
      action={onAdd ? {
        label: addButtonText || `Add ${itemName}`,
        onClick: onAdd,
      } : undefined}
    />
  );
};

// ============================================================================
// COMPACT EMPTY STATE
// ============================================================================

interface CompactEmptyStateProps {
  message: string;
  icon?: LucideIcon;
  className?: string;
}

/**
 * Compact empty state for inline use
 */
export const CompactEmptyState: React.FC<CompactEmptyStateProps> = ({ 
  message, 
  icon: Icon = Inbox,
  className 
}) => {
  return (
    <div className={cn('flex flex-col items-center justify-center py-8 text-center', className)}>
      <Icon className="h-12 w-12 text-gray-400 mb-3" />
      <p className="text-gray-600 text-sm">{message}</p>
    </div>
  );
};
