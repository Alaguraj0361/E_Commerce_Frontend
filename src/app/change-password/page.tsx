'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { KeyRound, CheckCircle2, ArrowLeft } from 'lucide-react';
import { api } from '@/lib/api';
import { useAuthStore } from '@/store/authStore';
import {
  RoyalAuthLayout,
  AuthPasswordField,
  PasswordStrengthMeter,
  AuthSubmitButton,
} from '@/components/auth/RoyalAuthLayout';
import { toast } from 'sonner';

export default function ChangePasswordPage() {
  const router = useRouter();
  const { isAuthenticated, isLoading: authLoading, checkAuth } = useAuthStore();

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    checkAuth(true);
  }, [checkAuth]);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push('/login?redirect=/change-password');
    }
  }, [authLoading, isAuthenticated, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmNewPassword) {
      toast.error('New passwords do not match');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await api.post('/auth/change-password', {
        currentPassword,
        newPassword,
        confirmNewPassword,
      });

      if (res.data?.success) {
        setIsSuccess(true);
        setCurrentPassword('');
        setNewPassword('');
        setConfirmNewPassword('');
        toast.success('Password changed successfully!');
      }
    } catch (error: any) {
      toast.error(error.customMessage || 'Failed to update password');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (authLoading || !isAuthenticated) {
    return (
      <div
        className="min-h-screen flex items-center justify-center text-[#4A0D3F] text-sm font-serif"
        style={{
          background:
            'radial-gradient(ellipse 85% 75% at 52% 45%, #FFFDF7 0%, #FAF0D7 55%, #F3E0B8 100%)',
        }}
      >
        Verifying your account session...
      </div>
    );
  }

  return (
    <RoyalAuthLayout
      cardTitle="Change Password"
      headlineTop="Secure Your"
      headlineAccent="Nalmara Account"
      subtitle="Update your current password anytime to keep your wishlist and orders protected."
    >
      {isSuccess ? (
        <div className="p-5 bg-[#FAF3E6] border border-[#E2BF71] rounded-2xl text-center space-y-3">
          <div className="w-14 h-14 rounded-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border-2 border-[#E7C065] flex items-center justify-center mx-auto shadow-md">
            <CheckCircle2 className="w-7 h-7 text-[#FCE8A8]" />
          </div>
          <h3 className="font-serif font-bold text-lg text-[#4A0D3F]">
            Password Changed Successfully
          </h3>
          <p className="text-xs text-[#4A3243]">
            Your Nalmara Fashion account password is now updated.
          </p>
          <Link
            href="/account"
            className="royal-btn-shine inline-flex items-center justify-center w-full py-3 rounded-full bg-gradient-to-r from-[#4E023B] via-[#8B0D6D] to-[#9E0E7A] text-white border border-[#E7C065]/70 text-sm font-bold shadow-md hover:brightness-110 transition-all"
          >
            Back to My Account
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <AuthPasswordField
            label="Current Password"
            required
            minLength={1}
            value={currentPassword}
            onChange={setCurrentPassword}
            placeholder="Enter current password"
          />

          <AuthPasswordField
            label="New Password"
            required
            value={newPassword}
            onChange={setNewPassword}
            placeholder="Minimum 6 characters"
          />

          <AuthPasswordField
            label="Confirm New Password"
            required
            value={confirmNewPassword}
            onChange={setConfirmNewPassword}
            placeholder="Repeat new password"
          />

          <PasswordStrengthMeter password={newPassword} />

          <div className="pt-1">
            <AuthSubmitButton
              icon={<KeyRound className="w-4 h-4" />}
              label="Update Password"
              loadingLabel="Updating Password..."
              isLoading={isSubmitting}
            />
          </div>
        </form>
      )}

      <div className="text-center pt-2 border-t border-[#E5D5BA] text-xs font-medium text-[#3A1E30]">
        <Link
          href="/account"
          className="inline-flex items-center gap-1.5 font-bold text-[#720156] hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to My Account</span>
        </Link>
      </div>
    </RoyalAuthLayout>
  );
}
