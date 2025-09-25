'use client';

import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center p-8 max-w-md">
        <div className="mb-8">
          <h1 className="text-6xl font-bold text-cta mb-4">404</h1>
          <h2 className="text-2xl font-semibold text-white mb-2">Page Not Found</h2>
          <p className="text-gray-400">
            The page you are looking for doesn't exist or has been moved.
          </p>
        </div>
        
        <div className="flex flex-col space-y-4">
          <Link 
            href="/login" 
            className="px-6 py-3 bg-cta hover:bg-blue-700 text-white font-medium rounded-md transition-colors"
          >
            Go to Login
          </Link>
          
          <Link 
            href="/alerts" 
            className="px-6 py-3 bg-primary hover:bg-gray-800 text-white font-medium rounded-md transition-colors"
          >
            View Alerts
          </Link>
        </div>
      </div>
    </div>
  );
}
