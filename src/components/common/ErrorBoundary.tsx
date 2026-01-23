/**
 * @fileoverview Global Error Boundary Component
 * Catches React rendering errors and provides graceful fallback UI
 */

import React, { Component, ErrorInfo, ReactNode } from 'react';
import { parseError, logError, ParsedError } from '../lib/errors';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { AlertCircle, RefreshCw, Home } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: (error: ParsedError, resetError: () => void) => ReactNode;
  onError?: (error: ParsedError, errorInfo: ErrorInfo) => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: ParsedError | null;
}

/**
 * Global Error Boundary that catches all React rendering errors
 * 
 * @example
 * ```tsx
 * <ErrorBoundary>
 *   <App />
 * </ErrorBoundary>
 * ```
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
    };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    const parsedError = parseError(error);
    return {
      hasError: true,
      error: parsedError,
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    const parsedError = parseError(error);
    
    // Log the error
    logError(parsedError, {
      componentStack: errorInfo.componentStack,
      phase: 'render',
    });

    // Call custom error handler if provided
    this.props.onError?.(parsedError, errorInfo);
  }

  resetError = (): void => {
    this.setState({
      hasError: false,
      error: null,
    });
  };

  handleReload = (): void => {
    window.location.reload();
  };

  handleGoHome = (): void => {
    window.location.href = '/';
  };

  render(): ReactNode {
    const { hasError, error } = this.state;
    const { children, fallback } = this.props;

    if (hasError && error) {
      // Use custom fallback if provided
      if (fallback) {
        return fallback(error, this.resetError);
      }

      // Default fallback UI
      return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
          <Card className="max-w-2xl w-full shadow-2xl border-2 border-red-200">
            <CardHeader className="text-center pb-4">
              <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertCircle className="h-10 w-10 text-red-600" />
              </div>
              <CardTitle className="text-3xl font-bold text-gray-900">
                Oops! Something went wrong
              </CardTitle>
              <CardDescription className="text-lg mt-2">
                We encountered an unexpected error. Don't worry, your data is safe.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
              {/* Error Details (only in development) */}
              {process.env.NODE_ENV === 'development' && (
                <div className="bg-gray-900 text-gray-100 p-4 rounded-lg font-mono text-sm overflow-x-auto">
                  <div className="mb-2">
                    <span className="text-red-400 font-bold">Error Code:</span> {error.code}
                  </div>
                  <div className="mb-2">
                    <span className="text-red-400 font-bold">Message:</span> {error.message}
                  </div>
                  {error.stack && (
                    <details className="mt-4">
                      <summary className="cursor-pointer text-yellow-400 hover:text-yellow-300">
                        Stack Trace
                      </summary>
                      <pre className="mt-2 text-xs text-gray-300 whitespace-pre-wrap">
                        {error.stack}
                      </pre>
                    </details>
                  )}
                </div>
              )}

              {/* User-friendly message */}
              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
                <p className="text-gray-700">
                  <span className="font-semibold">What you can do:</span>
                </p>
                <ul className="mt-2 space-y-1 text-gray-600 ml-4 list-disc">
                  <li>Try refreshing the page</li>
                  <li>Go back to the home page</li>
                  <li>If the problem persists, contact support</li>
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  onClick={this.handleReload}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                  size="lg"
                >
                  <RefreshCw className="mr-2 h-5 w-5" />
                  Refresh Page
                </Button>
                <Button
                  onClick={this.handleGoHome}
                  variant="outline"
                  className="flex-1"
                  size="lg"
                >
                  <Home className="mr-2 h-5 w-5" />
                  Go to Home
                </Button>
              </div>

              {/* Additional Help */}
              <div className="text-center text-sm text-gray-500 pt-4 border-t">
                <p>
                  Need help? Contact us at{' '}
                  <a href="mailto:support@annsetu.com" className="text-blue-600 hover:underline">
                    support@annsetu.com
                  </a>
                </p>
                <p className="mt-1 text-xs">
                  Error ID: {error.code}-{Date.now().toString(36)}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      );
    }

    return children;
  }
}

/**
 * Hook to programmatically trigger error boundary
 */
export function useErrorBoundary() {
  const [, setError] = React.useState();

  const showBoundary = React.useCallback((error: Error) => {
    setError(() => {
      throw error;
    });
  }, []);

  return { showBoundary };
}
