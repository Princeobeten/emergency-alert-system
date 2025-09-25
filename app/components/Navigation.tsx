'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useApp } from '@/context/AppContext';

export default function Navigation() {
  const { user, logout } = useApp();
  const pathname = usePathname();

  if (!user) return null;

  const isActive = (path: string) => {
    return pathname === path ? 'bg-cta' : 'hover:bg-gray-800';
  };

  return (
    <header className="bg-primary shadow-md">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <h1 className="text-xl font-bold text-white">Emergency Alert System</h1>
          
          {user && (
            <nav className="hidden md:flex space-x-2">
              {user.role === 'user' && (
                <Link 
                  href="/alerts" 
                  className={`px-3 py-2 rounded-md text-sm font-medium text-white ${isActive('/alerts')}`}
                >
                  My Alerts
                </Link>
              )}
              
              {(user.role === 'responder' || user.role === 'admin') && (
                <Link 
                  href="/dashboard" 
                  className={`px-3 py-2 rounded-md text-sm font-medium text-white ${isActive('/dashboard')}`}
                >
                  Dashboard
                </Link>
              )}
            </nav>
          )}
        </div>
        
        {user && (
          <div className="flex items-center space-x-4">
            <span className="text-white text-sm hidden md:inline-block">
              {user.name} ({user.role})
            </span>
            <button
              onClick={logout}
              className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-md text-sm"
            >
              Sign Out
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
