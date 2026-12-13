"use client";

import React, { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Lock, Loader2, CheckCircle2 } from "lucide-react";
import { api } from "../../../lib/api";
import { InnerPageBanner } from "../../../components/layout/InnerPageBanner";
import { toast } from "sonner";

export default function ResetPasswordPage() {
  const params = useParams();
  const router = useRouter();
  const token = params.token as string;

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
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
        toast.success("Your password has been updated!");
        setTimeout(() => router.push("/login"), 2000);
      }
    } catch (error: any) {
      toast.error(error.customMessage || "Reset link is invalid or has expired");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen text-[#2B1726] overflow-x-clip"
      style={{
        background:
          "radial-gradient(ellipse 80% 70% at 50% 42%, #FFFDF8 0%, #FDF5E6 56%, #F6E6C9 100%)",
      }}
    >
      <InnerPageBanner
        title="Create New"
        titleHighlight="Password"
        badge="PATRON CREDENTIALS • NALMARA FASHION"
        image="/images/nalmara/hd/hero_stage_clean_desktop.jpg"
        subtitle="Choose a strong password with at least 6 characters for your Nalmara Patron account."
        breadcrumb={[
          { label: "Sign In", href: "/login" },
          { label: "Reset Password" },
        ]}
      />

      <div className="max-w-md mx-auto px-4 py-12 sm:py-16 pb-24 lg:pb-32">
        <div className="atelier-card-sheen bg-white rounded-[24px] p-7 md:p-9 border-[1.5px] border-[#E2BF71] shadow-[0_18px_40px_-10px_rgba(128,88,32,0.16)] space-y-5">
          {isSuccess ? (
            <div className="p-6 bg-[#FFFDF8] border border-[#E2BF71] rounded-xl text-center space-y-3">
              <div className="w-14 h-14 rounded-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border-2 border-[#E7C065] flex items-center justify-center mx-auto shadow-md">
                <CheckCircle2 className="w-7 h-7 text-[#F6D782]" />
              </div>
              <h3 className="font-serif font-bold text-lg text-[#4A0D3F]">
                Password Reset Successfully
              </h3>
              <p className="text-xs text-[#4A3243] font-medium">
                Your credentials are secure. Redirecting to sign in...
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#9A7228] mb-1.5">
                  New Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#C8942D] absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-[#FFFDF8] border border-[#DFBE76]/80 rounded-xl py-3.5 pl-11 pr-4 text-sm focus:outline-none focus:border-[#720156] focus:ring-2 focus:ring-[#DFBE76]/35 text-[#2B1726]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#9A7228] mb-1.5">
                  Confirm New Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#C8942D] absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-[#FFFDF8] border border-[#DFBE76]/80 rounded-xl py-3.5 pl-11 pr-4 text-sm focus:outline-none focus:border-[#720156] focus:ring-2 focus:ring-[#DFBE76]/35 text-[#2B1726]"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="royal-btn-shine w-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] text-white border border-[#E7C065] py-3.5 rounded-full text-xs font-extrabold uppercase tracking-[0.2em] flex items-center justify-center gap-2 shadow-[0_10px_24px_-6px_rgba(88,1,66,0.35)] transition-all hover:brightness-110 disabled:opacity-50 mt-4 cursor-pointer"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-[#F6D782]" />
                    Updating Password...
                  </>
                ) : (
                  "Update Password"
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
