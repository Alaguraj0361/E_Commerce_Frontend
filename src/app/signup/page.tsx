'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Lock, Mail, User, Phone, Loader2 } from 'lucide-react';
import { api } from '../../lib/api';
import { useAuthStore } from '../../store/authStore';
import { BrandLogo } from '../../components/ui/BrandLogo';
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
    <div className="min-h-[82vh] bg-[#FCFBFD] text-[#1E1326] py-14 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="max-w-md w-full space-y-6">
        <div className="text-center space-y-3">
          <div className="flex justify-center">
            <BrandLogo size="md" theme="light" />
          </div>
          <h1 className="font-serif text-3xl font-semibold text-[#1E1326] pt-2">
            Create Your <span className="italic font-normal text-[#720156]">Account</span>
          </h1>
          <p className="text-sm text-[#5B4E66] max-w-xs mx-auto">
            Save your delivery address, track orders, and enjoy early access to new collections.
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-[#EAE2F0] shadow-card p-6 sm:p-8 space-y-5">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#2E203B] mb-1.5">
                  First Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#84788F] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    placeholder="First name"
                    className="w-full bg-[#FCFBFD] border border-[#E5DBEE] rounded-xl py-2.5 pl-9 pr-3 text-sm focus:outline-none focus:border-[#720156] text-[#1E1326]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2E203B] mb-1.5">
                  Last Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  placeholder="Last name"
                  className="w-full bg-[#FCFBFD] border border-[#E5DBEE] rounded-xl py-2.5 px-3 text-sm focus:outline-none focus:border-[#720156] text-[#1E1326]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#2E203B] mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#84788F] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="Enter email address"
                  className="w-full bg-[#FCFBFD] border border-[#E5DBEE] rounded-xl py-2.5 pl-10 pr-3 text-sm focus:outline-none focus:border-[#720156] text-[#1E1326]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#2E203B] mb-1.5">
                Phone Number (Optional)
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-[#84788F] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="Enter phone number"
                  className="w-full bg-[#FCFBFD] border border-[#E5DBEE] rounded-xl py-2.5 pl-10 pr-3 text-sm focus:outline-none focus:border-[#720156] text-[#1E1326]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#2E203B] mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#84788F] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  placeholder="Minimum 6 characters"
                  className="w-full bg-[#FCFBFD] border border-[#E5DBEE] rounded-xl py-2.5 pl-10 pr-3 text-sm focus:outline-none focus:border-[#720156] text-[#1E1326]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#2E203B] mb-1.5">
                Confirm Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#84788F] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  placeholder="Confirm password"
                  className="w-full bg-[#FCFBFD] border border-[#E5DBEE] rounded-xl py-2.5 pl-10 pr-3 text-sm focus:outline-none focus:border-[#720156] text-[#1E1326]"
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
                  <span>Creating Account...</span>
                </>
              ) : (
                'Create Account'
              )}
            </button>
          </form>

          <div className="text-center pt-4 border-t border-[#F2ECF7] text-xs text-[#5B4E66]">
            Already have an account?{' '}
            <Link
              href={`/login?redirect=${redirectUrl}`}
              className="font-semibold text-[#720156] hover:underline"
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
    <Suspense fallback={<div className="max-w-md mx-auto py-20 text-center text-[#5B4E66] text-sm">Loading registration...</div>}>
      <SignupContent />
    </Suspense>
  );
}
