'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Mail, User, Phone, UserPlus } from 'lucide-react';
import { api } from '../../lib/api';
import { useAuthStore } from '../../store/authStore';
import {
  RoyalAuthLayout,
  AuthField,
  AuthPasswordField,
  PasswordStrengthMeter,
  AuthSubmitButton,
} from '../../components/auth/RoyalAuthLayout';
import { toast } from 'sonner';

function SignupContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawRedirect = searchParams.get('redirect') || '/account';
  const redirectUrl =
    rawRedirect.startsWith('/') &&
    !rawRedirect.startsWith('//') &&
    !rawRedirect.startsWith('/login') &&
    !rawRedirect.startsWith('/signup')
      ? rawRedirect
      : '/account';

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
          try {
            localStorage.setItem('auth_token', res.data.data.token);
          } catch {
            // Ignore storage restriction errors; HttpOnly cookie still works
          }
        }
        setUser(res.data.data.user);
        toast.success(`Welcome to NALMARA FASHION, ${res.data.data.user.firstName}!`);
        router.replace(redirectUrl);
      }
    } catch (error: any) {
      toast.error(error.customMessage || 'Registration failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <RoyalAuthLayout
      cardTitle="Create Your Account"
      headlineTop="Join the"
      headlineAccent="Nalmara Family"
      subtitle="Be the first to know about our latest collections, offers & more!"
    >
      <form onSubmit={handleSubmit} className="space-y-3.5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <AuthField
            icon={<User className="w-3.5 h-3.5" />}
            label="First Name"
            required
            value={formData.firstName}
            onChange={(val) => setFormData({ ...formData, firstName: val })}
            placeholder="Enter first name"
          />
          <AuthField
            icon={<User className="w-3.5 h-3.5" />}
            label="Last Name"
            required
            value={formData.lastName}
            onChange={(val) => setFormData({ ...formData, lastName: val })}
            placeholder="Enter last name"
          />
        </div>

        <AuthField
          icon={<Mail className="w-3.5 h-3.5" />}
          label="Email Address"
          required
          type="email"
          value={formData.email}
          onChange={(val) => setFormData({ ...formData, email: val })}
          placeholder="Enter email address"
        />

        <AuthField
          icon={<Phone className="w-3.5 h-3.5" />}
          label="Phone Number"
          optionalTag="(Optional)"
          type="tel"
          value={formData.phone}
          onChange={(val) => setFormData({ ...formData, phone: val })}
          placeholder="Enter phone number"
        />

        <AuthPasswordField
          label="Password"
          required
          value={formData.password}
          onChange={(val) => setFormData({ ...formData, password: val })}
          placeholder="Minimum 6 characters"
        />

        <AuthPasswordField
          label="Confirm Password"
          required
          value={formData.confirmPassword}
          onChange={(val) => setFormData({ ...formData, confirmPassword: val })}
          placeholder="Confirm password"
        />

        <PasswordStrengthMeter password={formData.password} />

        <div className="pt-1">
          <AuthSubmitButton
            icon={<UserPlus className="w-4 h-4" />}
            label="Create Account"
            loadingLabel="Creating Account..."
            isLoading={isLoading}
          />
        </div>
      </form>

      <div className="text-center pt-1 text-xs font-medium text-[#3A1E30]">
        Already have an account?{' '}
        <Link
          href={`/login?redirect=${encodeURIComponent(redirectUrl)}`}
          className="font-bold text-[#720156] hover:underline"
        >
          Sign In &gt;
        </Link>
      </div>
    </RoyalAuthLayout>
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
              'radial-gradient(ellipse 85% 75% at 52% 45%, #FFFDF7 0%, #FAF0D7 55%, #F3E0B8 100%)',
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
