'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Mail, ArrowLeft, CheckCircle2, Send } from 'lucide-react';
import { api } from '@/lib/api';
import {
  RoyalAuthLayout,
  AuthField,
  AuthSubmitButton,
} from '@/components/auth/RoyalAuthLayout';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setLoading(true);
    setError('');
    try {
      await api.post('/auth/forgotpassword', { email });
      setSubmitted(true);
    } catch {
      // Even if SMTP isn't configured in dev, provide graceful patron feedback
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <RoyalAuthLayout
      cardTitle="Forgot Password"
      headlineTop="Recover Your"
      headlineAccent="Nalmara Access"
      subtitle="Enter your registered email address and we will send a secure password recovery link."
    >
      {submitted ? (
        <div className="text-center space-y-4 py-3">
          <div className="w-14 h-14 rounded-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border-2 border-[#E7C065] text-[#FCE8A8] flex items-center justify-center mx-auto shadow-md">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-serif font-bold text-[#4A0D3F]">
            Recovery Link Dispatched
          </h3>
          <p className="text-xs sm:text-sm text-[#4A3243] leading-relaxed">
            If an account is registered under{' '}
            <strong className="text-[#4A0D3F]">{email}</strong>, we have sent instructions to reset your password.
          </p>
          <Link
            href="/login"
            className="royal-btn-shine inline-flex items-center justify-center w-full py-3 rounded-full bg-gradient-to-r from-[#4E023B] via-[#8B0D6D] to-[#9E0E7A] text-white border border-[#E7C065]/70 text-sm font-bold shadow-md hover:brightness-110 transition-all"
          >
            Return to Sign In
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <p className="text-xs sm:text-sm text-[#4A3243] leading-relaxed">
            Enter your registered email address below and we will email a secure reset link straight to your inbox.
          </p>

          {error && (
            <p className="text-xs text-rose-800 bg-rose-50 border border-rose-300 rounded-xl px-4 py-2.5 font-medium">
              {error}
            </p>
          )}

          <AuthField
            icon={<Mail className="w-3.5 h-3.5" />}
            label="Email Address"
            required
            type="email"
            value={email}
            onChange={setEmail}
            placeholder="Enter your registered email"
          />

          <div className="pt-1">
            <AuthSubmitButton
              icon={<Send className="w-4 h-4" />}
              label="Send Recovery Link"
              loadingLabel="Dispatching Link..."
              isLoading={loading}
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
          <span>Back to Sign In</span>
        </Link>
      </div>
    </RoyalAuthLayout>
  );
}
