'use client'
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '../../components/ui/dialog';
import { Upload, UserCircle } from 'lucide-react';
import GoogleLoginButton from '../login/GoogleLoginButton';

export default function SignupPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showProfileModal, setShowProfileModal] = useState(false);

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    // Show profile setup modal after signup
    setShowProfileModal(true);
  };

  const handleGoogleSignup = () => {
    // Show profile setup modal after Google signup
    setShowProfileModal(true);
  };

  const handleUploadResume = () => {
    // Mock file upload - navigate to dashboard
    setShowProfileModal(false);
    router.push('/dashboard');
  };

  const handleManualSetup = () => {
    // Navigate to dashboard for manual setup
    setShowProfileModal(false);
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-50 relative overflow-hidden">
      {/* <AnimatedBackground /> */}
      <Header />
      
      <div className="relative z-10 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <div className="bg-neutral-900/50 backdrop-blur-sm border border-neutral-800 rounded-2xl p-8 shadow-2xl">
            <h1 className="text-3xl font-light tracking-tight mb-2">
              Create Account
            </h1>
            <p className="text-neutral-400 mb-8">
              Get started with Aria by Alchorian
            </p>

            <form onSubmit={handleSignup} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-neutral-300">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-neutral-800/50 border-neutral-700 text-white placeholder:text-neutral-500 focus:border-blue-500 focus:ring-blue-500/20"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-neutral-300">
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-neutral-800/50 border-neutral-700 text-white placeholder:text-neutral-500 focus:border-blue-500 focus:ring-blue-500/20"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="text-neutral-300">
                  Confirm Password
                </Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="bg-neutral-800/50 border-neutral-700 text-white placeholder:text-neutral-500 focus:border-blue-500 focus:ring-blue-500/20"
                  required
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-blue-500 hover:bg-blue-600 text-white"
              >
                Sign Up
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

            <GoogleLoginButton/>

            <p className="mt-6 text-center text-sm text-neutral-400">
              Already have an account?{' '}
              <Link
                href="/login"
                className="text-blue-400 hover:text-blue-300 transition-colors"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Profile Setup Modal */}
      <Dialog open={showProfileModal} onOpenChange={setShowProfileModal}>
        <DialogContent className="bg-neutral-900 border-neutral-800 text-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-light">
              Set Up Your Profile
            </DialogTitle>
            <DialogDescription className="text-neutral-400">
              Choose how you&apos;d like to create your profile
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <button
              onClick={handleUploadResume}
              className="group relative p-6 rounded-xl border-2 border-neutral-800 hover:border-blue-500 bg-neutral-800/30 hover:bg-neutral-800/50 transition-all text-left"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-blue-500/10 text-blue-400 group-hover:bg-blue-500/20 transition-colors">
                  <Upload className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-medium mb-1">Upload Resume (PDF)</h3>
                  <p className="text-sm text-neutral-400">
                    Automatically extract your information from your existing resume
                  </p>
                </div>
              </div>
            </button>

            <button
              onClick={handleManualSetup}
              className="group relative p-6 rounded-xl border-2 border-neutral-800 hover:border-blue-500 bg-neutral-800/30 hover:bg-neutral-800/50 transition-all text-left"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-blue-500/10 text-blue-400 group-hover:bg-blue-500/20 transition-colors">
                  <UserCircle className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-medium mb-1">Add Manually</h3>
                  <p className="text-sm text-neutral-400">
                    Enter your profile information step by step
                  </p>
                </div>
              </div>
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
