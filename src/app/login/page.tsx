'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import GoogleLoginButton from './GoogleLoginButton';
import { loginUser } from '@/lib/api/auth';
import { showSuccess, showError, showInfo } from '@/lib/toast';

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (loading) return;

    // 🔍 Basic validation (fast fail)
    if (!email || !password) {
      showInfo('Please enter both email and password');
      return;
    }

    setLoading(true);

    try {
      showInfo('Signing you in...');

      await loginUser({ email, password });

      showSuccess('Login successful! Redirecting...');

      setTimeout(() => {
        router.replace('/dashboard');
      }, 2000);

    } catch (err: any) {
      showError(err?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false); // ✅ always reset
    }
  };

  const handleGoogleLogin = () => {
    showInfo('Redirecting to Google...');
    router.push('/dashboard');
  };

  return (
    <div className="h-screen bg-neutral-950 text-neutral-50 relative overflow-hidden">
      <Header />

      <div className="relative z-10 flex items-center justify-center px-6 py-12 mt-25">
        <div className="w-full max-w-md">
          <div className="bg-neutral-900/50 backdrop-blur-sm border border-neutral-800 rounded-2xl p-8 shadow-2xl">
            
            <h1 className="text-3xl font-light tracking-tight mb-2">
              Welcome Back
            </h1>
            <p className="text-neutral-400 mb-8">
              Sign in to access your dashboard
            </p>

            <form onSubmit={handleLogin} className="space-y-6">

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  disabled={loading}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  disabled={loading}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white disabled:opacity-50"
              >
                {loading ? 'Signing in...' : 'Sign In'}
              </Button>
            </form>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-neutral-800"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-neutral-900/50 text-neutral-400">
                  Or continue with
                </span>
              </div>
            </div>

            <GoogleLoginButton />

            <p className="mt-6 text-center text-sm text-neutral-400">
              Don&apos;t have an account?{' '}
              <Link
                href="/signup"
                className="text-blue-400 hover:text-blue-300 transition-colors"
              >
                Sign up
              </Link>
            </p>

          </div>
        </div>
      </div>
    </div>
  );
}