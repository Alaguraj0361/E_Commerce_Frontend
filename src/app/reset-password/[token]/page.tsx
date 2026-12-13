'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { CheckCircle2, KeyRound, ArrowLeft } from 'lucide-react';
import { api } from '../../../lib/api';
import {
  RoyalAuthLayout,
  AuthPasswordField,
  PasswordStrengthMeter,
  AuthSubmitButton,
} from '../../../components/auth/RoyalAuthLayout';
import { toast } from 'sonner';

export default function ResetPasswordPage() {
  const params = useParams();
  const router = useRouter();
  const token = params.token as string;

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    setIsLoading(true);
    try {
      const res = await api.post(`/auth/reset-password/${token}`, {
        password,
        confirmPassword,
      });

      if (res.data?.success) {
        setIsSuccess(true);
        toast.success('Your password has been updated!');
        setTimeout(() => router.push('/login'), 2000);
      }
    } catch (error: any) {
      toast.error(error.customMessage || 'Reset link is invalid or has expired');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <RoyalAuthLayout
      cardTitle="Reset Password"
      headlineTop="Create a New"
      headlineAccent="Nalmara Password"
      subtitle="Choose a strong password of at least 6 characters to keep your patron account safe."
    >
      {isSuccess ? (
        <div className="p-5 bg-[#FAF3E6] border border-[#E2BF71] rounded-2xl text-center space-y-3">
          <div className="w-14 h-14 rounded-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border-2 border-[#E7C065] flex items-center justify-center mx-auto shadow-md">
            <CheckCircle2 className="w-7 h-7 text-[#FCE8A8]" />
          </div>
          <h3 className="font-serif font-bold text-lg text-[#4A0D3F]">
            Password Updated Successfully
          </h3>
          <p className="text-xs text-[#4A3243] font-medium">
            Your credentials are secure. Redirecting to sign in...
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <AuthPasswordField
            label="New Password"
            required
            value={password}
            onChange={setPassword}
            placeholder="Minimum 6 characters"
          />

          <AuthPasswordField
            label="Confirm New Password"
            required
            value={confirmPassword}
            onChange={setConfirmPassword}
            placeholder="Confirm new password"
          />

          <PasswordStrengthMeter password={password} />

          <div className="pt-1">
            <AuthSubmitButton
              icon={<KeyRound className="w-4 h-4" />}
              label="Update Password"
              loadingLabel="Updating Password..."
              isLoading={isLoading}
            />
          </div>
        </form>
      )}

      <div className="text-center pt-2 border-t border-[#E5D5BA] text-xs font-medium text-[#3A1E30]">
        <Link
          href="/login"
          className="inline-flex items-center gap-1.5 font-bold text-[#720156] hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Return to Sign In</span>
        </Link>
      </div>
    </RoyalAuthLayout>
  );
}
