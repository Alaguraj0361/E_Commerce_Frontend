"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, ArrowLeft, CheckCircle2 } from "lucide-react";
import { api } from "@/lib/api";
import { InnerPageBanner } from "@/components/layout/InnerPageBanner";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setLoading(true);
    setError("");
    try {
      await api.post("/auth/forgotpassword", { email });
      setSubmitted(true);
    } catch {
      // Even if SMTP isn't configured in dev, provide graceful patron feedback
      setSubmitted(true);
    } finally {
      setLoading(false);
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
        title="Recover"
        titleHighlight="Access"
        badge="ATELIER SECURITY • PATRON HELP"
        image="/images/nalmara/hd/hero_stage_clean_desktop.jpg"
        subtitle="Enter your registered email address and we will send you a secure link to reset your password."
        breadcrumb={[
          { label: "Sign In", href: "/login" },
          { label: "Recover Access" },
        ]}
      />

      <div className="max-w-md mx-auto px-4 py-12 sm:py-16 pb-24 lg:pb-32">
        <div className="atelier-card-sheen bg-white rounded-[24px] border-[1.5px] border-[#E2BF71] p-7 md:p-9 shadow-[0_18px_40px_-10px_rgba(128,88,32,0.16)] space-y-6">
          <Link
            href="/login"
            className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#720156] hover:underline transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#C8942D]" /> Back to Sign In
          </Link>

          {submitted ? (
            <div className="text-center space-y-4 py-4">
              <div className="w-14 h-14 rounded-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border-2 border-[#E7C065] text-[#FFF3CC] flex items-center justify-center mx-auto shadow-md">
                <CheckCircle2 className="w-7 h-7 text-[#F6D782]" />
              </div>
              <h2 className="text-2xl font-serif font-bold text-[#4A0D3F]">
                Recovery Link Dispatched
              </h2>
              <p className="text-sm text-[#4A3243] leading-relaxed">
                If an account is registered under{" "}
                <span className="font-bold text-[#4A0D3F]">{email}</span>, we have sent instructions to reset your password.
              </p>
              <Link
                href="/login"
                className="royal-btn-shine inline-flex items-center justify-center w-full py-3.5 rounded-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] text-white border border-[#E7C065] text-xs font-extrabold uppercase tracking-[0.2em] hover:brightness-110 transition-all mt-2 shadow-md"
              >
                Return to Login
              </Link>
            </div>
          ) : (
            <>
              <p className="text-sm text-[#4A3243] leading-relaxed">
                Enter your registered email address and we will send you a secure link to reset your password.
              </p>

              {error && (
                <p className="text-xs text-rose-800 bg-rose-50 border border-rose-300 rounded-xl px-4 py-3 font-medium">
                  {error}
                </p>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#9A7228] mb-1.5">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#C8942D] absolute left-4 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="patron@example.com"
                      className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-[#DFBE76]/80 bg-[#FFFDF8] text-sm text-[#2B1726] focus:outline-none focus:border-[#720156] focus:ring-2 focus:ring-[#DFBE76]/35 transition-colors"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="royal-btn-shine w-full py-3.5 rounded-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] text-white border border-[#E7C065] text-xs font-extrabold uppercase tracking-[0.2em] hover:brightness-110 transition-all disabled:opacity-60 shadow-[0_10px_24px_-6px_rgba(88,1,66,0.35)] cursor-pointer"
                >
                  {loading ? "Dispatching..." : "Send Recovery Link"}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
