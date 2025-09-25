'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import toast from 'react-hot-toast';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { login, user } = useApp();

  // If user is already logged in, redirect to appropriate page
  if (user) {
    if (user.role === 'user') {
      router.push('/alerts');
    } else {
      router.push('/dashboard');
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const result = login(email, password);
      
      if (result.success) {
        toast.success(`Welcome, ${result.user?.name}`);
        
        // Redirect based on user role
        if (result.user?.role === 'user') {
          router.push('/alerts');
        } else {
          router.push('/dashboard');
        }
      } else {
        toast.error(result.error || 'Login failed');
      }
    } catch (error) {
      toast.error('An error occurred during login');
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col  items-center justify-center bg-background">
       <div className="mt-8 text-center">
          <p className="text-gray-400 text-sm">
            Demo Accounts:
          </p>
          <div className="mt-2 mb-4 flex items-center justify-center gap-4 text-sm text-gray-400">
            <div>
              <p className="font-semibold">User</p>
              <p>user1@example.com</p>
              <p>pass123</p>
            </div>
            <div>
              <p className="font-semibold">Responder</p>
              <p>responder1@example.com</p>
              <p>pass123</p>
            </div>
            <div>
              <p className="font-semibold">Admin</p>
              <p>admin@example.com</p>
              <p>pass123</p>
            </div>
          </div>
        </div>
      <div className="max-w-md w-full p-8 bg-primary rounded-lg shadow-lg">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white">Emergency Alert System</h1>
          <p className="text-gray-300 mt-2">Sign in to access the system</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-cta"
              placeholder="user@example.com"
              required
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-1">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-cta"
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-2 px-4 bg-cta hover:bg-blue-700 text-white font-bold rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cta disabled:opacity-50"
          >
            {isLoading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

       
      </div>
     
    </div>
  );
}
