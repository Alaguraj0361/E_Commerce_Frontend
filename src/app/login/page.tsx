'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Lock, Mail, Loader2, ShieldCheck } from 'lucide-react';
import { api } from '../../lib/api';
import { useAuthStore } from '../../store/authStore';
import { InnerPageBanner } from '../../components/layout/InnerPageBanner';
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
    <div
      className="min-h-screen text-[#2B1726] overflow-x-clip"
      style={{
        background:
          'radial-gradient(ellipse 80% 70% at 50% 42%, #FFFDF8 0%, #FDF5E6 56%, #F6E6C9 100%)',
      }}
    >
      <InnerPageBanner
        title="Welcome"
        titleHighlight="Back"
        badge="PATRON SIGN IN • NALMARA FASHION"
        image="/images/nalmara/hd/hero_stage_clean_desktop.jpg"
        subtitle="Sign in to view your saved wishlist, delivery addresses, and order status."
        breadcrumb={[{ label: 'Sign In' }]}
      />

      <div className="max-w-md mx-auto px-4 sm:px-6 py-12 sm:py-16 pb-24 lg:pb-32">
        <div className="atelier-card-sheen bg-white rounded-[24px] border-[1.5px] border-[#E2BF71] shadow-[0_18px_40px_-10px_rgba(128,88,32,0.16)] p-6 sm:p-8 space-y-5">
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#4A0D3F] mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#C8942D] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full bg-[#FFFDF8] border border-[#DFBE76]/80 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-[#720156] focus:ring-2 focus:ring-[#DFBE76]/35 text-[#2B1726] placeholder:text-[#8E7685]"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-xs font-bold text-[#4A0D3F]">
                  Password
                </label>
                <Link
                  href="/forgot-password"
                  className="text-xs text-[#720156] hover:underline font-semibold"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#C8942D] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full bg-[#FFFDF8] border border-[#DFBE76]/80 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-[#720156] focus:ring-2 focus:ring-[#DFBE76]/35 text-[#2B1726] placeholder:text-[#8E7685]"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="royal-btn-shine w-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border border-[#E7C065] hover:brightness-110 text-white py-3.5 rounded-full text-sm font-semibold flex items-center justify-center gap-2 transition-all shadow-[0_10px_24px_-6px_rgba(88,1,66,0.35)] disabled:opacity-50 mt-2 cursor-pointer"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-[#F6D782]" />
                  <span>Signing In...</span>
                </>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          <div className="flex items-center justify-center gap-1.5 text-xs text-[#6B4A60]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#C8942D]" />
            <span>Secure &amp; Encrypted Login</span>
          </div>

          <div className="text-center pt-4 border-t border-[#E6C574]/45 text-xs text-[#4A3243]">
            Don&apos;t have an account yet?{' '}
            <Link
              href={`/signup?redirect=${redirectUrl}`}
              className="font-bold text-[#720156] hover:underline"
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
        <div
          className="min-h-screen flex items-center justify-center text-[#4A0D3F] text-sm font-serif"
          style={{
            background:
              'radial-gradient(ellipse 80% 70% at 50% 42%, #FFFDF8 0%, #FDF5E6 56%, #F6E6C9 100%)',
          }}
        >
          Loading sign-in...
        </div>
      }
    >
      <LoginContent />
    </Suspense>
  );
}
