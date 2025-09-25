'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';

type AuthCheckProps = {
  children: React.ReactNode;
  allowedRoles?: ('user' | 'responder' | 'admin')[];
};

export default function AuthCheck({ children, allowedRoles = ['user', 'responder', 'admin'] }: AuthCheckProps) {
  const { user } = useApp();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.push('/login');
    } else if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
      // Redirect to appropriate page based on role if not authorized
      switch (user.role) {
        case 'user':
          router.push('/alerts');
          break;
        case 'responder':
        case 'admin':
          router.push('/dashboard');
          break;
        default:
          router.push('/login');
      }
    }
  }, [user, router, allowedRoles]);

  // If no user or not authorized, don't render children
  if (!user || (allowedRoles.length > 0 && !allowedRoles.includes(user.role))) {
    return null;
  }

  return <>{children}</>;
}
