'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Mail, LogIn } from 'lucide-react';
import { api } from '../../lib/api';
import { useAuthStore } from '../../store/authStore';
import {
  RoyalAuthLayout,
  AuthField,
  AuthPasswordField,
  AuthSubmitButton,
} from '../../components/auth/RoyalAuthLayout';
import { toast } from 'sonner';

function LoginContent() {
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
          try {
            localStorage.setItem('auth_token', res.data.data.token);
          } catch {
            // Ignore storage restriction errors; HttpOnly cookie still works
          }
        }
        setUser(res.data.data.user);
        toast.success(`Welcome back, ${res.data.data.user.firstName}!`);
        router.replace(redirectUrl);
      }
    } catch (error: any) {
      toast.error(error.customMessage || 'Invalid email or password');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <RoyalAuthLayout
      cardTitle="Sign In"
      headlineTop="Welcome Back to"
      headlineAccent="Nalmara Family"
      subtitle="Sign in to access your saved wishlist, delivery addresses & live order tracking."
    >
      <form onSubmit={handleLogin} className="space-y-4">
        <AuthField
          icon={<Mail className="w-3.5 h-3.5" />}
          label="Email Address"
          required
          type="email"
          value={email}
          onChange={setEmail}
          placeholder="Enter your email address"
        />

        <AuthPasswordField
          label="Password"
          required
          minLength={1}
          value={password}
          onChange={setPassword}
          placeholder="Enter your password"
          rightLabelSlot={
            <Link
              href="/forgot-password"
              className="text-xs font-bold text-[#720156] hover:underline"
            >
              Forgot password?
            </Link>
          }
        />

        <div className="pt-1">
          <AuthSubmitButton
            icon={<LogIn className="w-4 h-4" />}
            label="Sign In"
            loadingLabel="Signing In..."
            isLoading={isLoading}
          />
        </div>
      </form>

      <div className="text-center pt-1 text-xs font-medium text-[#3A1E30]">
        Don&apos;t have an account yet?{' '}
        <Link
          href={`/signup?redirect=${encodeURIComponent(redirectUrl)}`}
          className="font-bold text-[#720156] hover:underline"
        >
          Create Account &gt;
        </Link>
      </div>
    </RoyalAuthLayout>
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
              'radial-gradient(ellipse 85% 75% at 52% 45%, #FFFDF7 0%, #FAF0D7 55%, #F3E0B8 100%)',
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
