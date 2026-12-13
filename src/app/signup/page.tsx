'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Lock, Mail, User, Phone, Loader2 } from 'lucide-react';
import { api } from '../../lib/api';
import { useAuthStore } from '../../store/authStore';
import { InnerPageBanner } from '../../components/layout/InnerPageBanner';
import { toast } from 'sonner';

function SignupContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectUrl = searchParams.get('redirect') || '/account';

  const { setUser } = useAuthStore();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    setIsLoading(true);
    try {
      const res = await api.post('/auth/register', formData);
      if (res.data?.success && res.data.data?.user) {
        if (res.data.data?.token) {
          localStorage.setItem('auth_token', res.data.data.token);
        }
        setUser(res.data.data.user);
        toast.success(`Welcome to NALMARA FASHION, ${res.data.data.user.firstName}!`);
        router.push(redirectUrl);
      }
    } catch (error: any) {
      toast.error(error.customMessage || 'Registration failed');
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
        title="Create Your"
        titleHighlight="Account"
        badge="JOIN NALMARA FASHION • PATRON"
        image="/images/nalmara/hd/hero_stage_clean_desktop.jpg"
        subtitle="Save your delivery address, track orders, and enjoy early access to new collections."
        breadcrumb={[{ label: 'Create Account' }]}
      />

      <div className="max-w-md mx-auto px-4 sm:px-6 py-12 sm:py-16 pb-24 lg:pb-32">
        <div className="atelier-card-sheen bg-white rounded-[24px] border-[1.5px] border-[#E2BF71] shadow-[0_18px_40px_-10px_rgba(128,88,32,0.16)] p-6 sm:p-8 space-y-5">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#4A0D3F] mb-1.5">
                  First Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#C8942D] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    placeholder="First name"
                    className="w-full bg-[#FFFDF8] border border-[#DFBE76]/80 rounded-xl py-2.5 pl-9 pr-3 text-sm focus:outline-none focus:border-[#720156] text-[#2B1726]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#4A0D3F] mb-1.5">
                  Last Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  placeholder="Last name"
                  className="w-full bg-[#FFFDF8] border border-[#DFBE76]/80 rounded-xl py-2.5 px-3 text-sm focus:outline-none focus:border-[#720156] text-[#2B1726]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#4A0D3F] mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#C8942D] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="Enter email address"
                  className="w-full bg-[#FFFDF8] border border-[#DFBE76]/80 rounded-xl py-2.5 pl-10 pr-3 text-sm focus:outline-none focus:border-[#720156] text-[#2B1726]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#4A0D3F] mb-1.5">
                Phone Number (Optional)
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-[#C8942D] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="Enter phone number"
                  className="w-full bg-[#FFFDF8] border border-[#DFBE76]/80 rounded-xl py-2.5 pl-10 pr-3 text-sm focus:outline-none focus:border-[#720156] text-[#2B1726]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#4A0D3F] mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#C8942D] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  placeholder="Minimum 6 characters"
                  className="w-full bg-[#FFFDF8] border border-[#DFBE76]/80 rounded-xl py-2.5 pl-10 pr-3 text-sm focus:outline-none focus:border-[#720156] text-[#2B1726]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#4A0D3F] mb-1.5">
                Confirm Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#C8942D] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  placeholder="Confirm password"
                  className="w-full bg-[#FFFDF8] border border-[#DFBE76]/80 rounded-xl py-2.5 pl-10 pr-3 text-sm focus:outline-none focus:border-[#720156] text-[#2B1726]"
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
                  <span>Creating Account...</span>
                </>
              ) : (
                'Create Account'
              )}
            </button>
          </form>

          <div className="text-center pt-4 border-t border-[#E6C574]/45 text-xs text-[#4A3243]">
            Already have an account?{' '}
            <Link
              href={`/login?redirect=${redirectUrl}`}
              className="font-bold text-[#720156] hover:underline"
            >
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SignupPage() {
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
          Loading registration...
        </div>
      }
    >
      <SignupContent />
    </Suspense>
  );
}
