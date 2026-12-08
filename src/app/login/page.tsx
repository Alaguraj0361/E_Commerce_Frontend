'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Lock, Mail, Loader2, ShieldCheck } from 'lucide-react';
import { api } from '../../lib/api';
import { useAuthStore } from '../../store/authStore';
import { BrandLogo } from '../../components/ui/BrandLogo';
import { toast } from 'sonner';

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectUrl = searchParams.get('redirect') || '/account';

  const { setUser } = useAuthStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await api.post('/auth/login', {
        email,
        password,
      });

      if (res.data?.success && res.data.data?.user) {
        if (res.data.data?.token) {
          localStorage.setItem('auth_token', res.data.data.token);
        }
        setUser(res.data.data.user);
        toast.success(`Welcome back, ${res.data.data.user.firstName}!`);
        router.push(redirectUrl);
      }
    } catch (error: any) {
      toast.error(error.customMessage || 'Invalid email or password');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[82vh] bg-[#FCFBFD] text-[#1E1326] py-14 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="max-w-md w-full space-y-6">
        <div className="text-center space-y-3">
          <div className="flex justify-center">
            <BrandLogo size="md" theme="light" />
          </div>
          <h1 className="font-serif text-3xl font-semibold text-[#1E1326] pt-2">
            Welcome <span className="italic font-normal text-[#720156]">Back</span>
          </h1>
          <p className="text-sm text-[#5B4E66] max-w-xs mx-auto">
            Sign in to view your saved wishlist, delivery addresses, and order status.
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-[#EAE2F0] shadow-card p-6 sm:p-8 space-y-5">
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#2E203B] mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#84788F] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full bg-[#FCFBFD] border border-[#E5DBEE] rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-[#720156] text-[#1E1326] placeholder:text-[#9A8FA6]"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-xs font-semibold text-[#2E203B]">
                  Password
                </label>
                <Link
                  href="/forgot-password"
                  className="text-xs text-[#720156] hover:underline font-medium"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#84788F] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full bg-[#FCFBFD] border border-[#E5DBEE] rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-[#720156] text-[#1E1326] placeholder:text-[#9A8FA6]"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#720156] hover:bg-[#580142] text-[#F7EED7] py-3.5 rounded-full text-sm font-semibold flex items-center justify-center gap-2 transition-colors disabled:opacity-50 mt-2 cursor-pointer"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Signing In...</span>
                </>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          <div className="flex items-center justify-center gap-1.5 text-xs text-[#7D6E8A]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#A28142]" />
            <span>Secure &amp; Encrypted Login</span>
          </div>

          <div className="text-center pt-4 border-t border-[#F2ECF7] text-xs text-[#5B4E66]">
            Don&apos;t have an account yet?{' '}
            <Link
              href={`/signup?redirect=${redirectUrl}`}
              className="font-semibold text-[#720156] hover:underline"
            >
              Create Account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-md mx-auto py-20 text-center text-[#5B4E66] text-sm">
          Loading sign-in...
        </div>
      }
    >
      <LoginContent />
    </Suspense>
  );
}
