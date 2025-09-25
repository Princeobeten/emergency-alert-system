'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center p-8 max-w-md">
        <div className="mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-500 mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h2 className="text-2xl font-semibold text-white mb-2">Something went wrong!</h2>
          <p className="text-gray-400 mb-4">
            We apologize for the inconvenience. Please try again or contact support if the problem persists.
          </p>
          <p className="text-xs text-gray-500 mb-4">
            Error: {error.message || 'Unknown error'}
          </p>
        </div>
        
        <div className="flex flex-col space-y-4">
          <button
            onClick={() => reset()}
            className="px-6 py-3 bg-cta hover:bg-blue-700 text-white font-medium rounded-md transition-colors"
          >
            Try again
          </button>
          
          <Link 
            href="/login" 
            className="px-6 py-3 bg-primary hover:bg-gray-800 text-white font-medium rounded-md transition-colors"
          >
            Return to Login
          </Link>
        </div>
      </div>
    </div>
  );
}
