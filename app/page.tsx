'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    router.push('/login');
  }, [router]);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-white mb-4">Emergency Alert System</h1>
        <p className="text-gray-300 mb-8">Redirecting to login...</p>
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cta mx-auto"></div>
      </div>
    </div>
  );
}
