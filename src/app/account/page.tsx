'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  User as UserIcon,
  Package,
  Heart,
  KeyRound,
  LogOut,
  ShieldCheck,
  ChevronRight,
  Clock,
  ArrowRight,
} from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { api } from '../../lib/api';
import { Order } from '../../types';
import { formatCurrency } from '../../lib/utils';
import { InnerPageBanner } from '../../components/layout/InnerPageBanner';
import { toast } from 'sonner';

export default function AccountPage() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading, logout, checkAuth } = useAuthStore();
  const [recentOrders, setRecentOrders] = useState<Order[]>([]);
  const [activeTab, setActiveTab] = useState<'overview' | 'password'>('overview');

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [isChangingPassword, setIsChangingPassword] = useState(false);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login?redirect=/account');
    }
  }, [isLoading, isAuthenticated, router]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await api.get('/orders');
        if (res.data?.success && res.data.data) {
          setRecentOrders(res.data.data.slice(0, 3));
        }
      } catch {
        // Ignore
      }
    };
    if (isAuthenticated) {
      fetchOrders();
    }
  }, [isAuthenticated]);

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmNewPassword) {
      toast.error('New passwords do not match');
      return;
    }

    setIsChangingPassword(true);
    try {
      const res = await api.post('/auth/change-password', {
        currentPassword,
        newPassword,
        confirmNewPassword,
      });

      if (res.data?.success) {
        toast.success('Password changed successfully');
        setCurrentPassword('');
        setNewPassword('');
        setConfirmNewPassword('');
        setActiveTab('overview');
      }
    } catch (error: any) {
      toast.error(error.customMessage || 'Failed to update password');
    } finally {
      setIsChangingPassword(false);
    }
  };

  if (isLoading || !user) {
    return (
      <div
        className="min-h-[60vh] flex items-center justify-center text-[#4A0D3F] font-serif"
        style={{
          background:
            'radial-gradient(ellipse 80% 70% at 50% 42%, #FFFDF8 0%, #FDF5E6 56%, #F6E6C9 100%)',
        }}
      >
        Loading Your Royal Account...
      </div>
    );
  }

  return (
    <div
      className="min-h-screen text-[#2B1726] overflow-x-clip"
      style={{
        background:
          'radial-gradient(ellipse 80% 70% at 50% 42%, #FFFDF8 0%, #FDF5E6 56%, #F6E6C9 100%)',
      }}
    >
      {/* 1. ROYAL HERO BANNER */}
      <InnerPageBanner
        title={user.firstName}
        titleHighlight={user.lastName || 'Account'}
        badge="MY CUSTOMER ACCOUNT • ROYAL PATRON"
        image="/images/nalmara/hd/hero_stage_clean_desktop.jpg"
        subtitle={user.email}
        breadcrumb={[{ label: 'My Account' }]}
      >
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          {user.role === 'admin' && (
            <a
              href="http://localhost:3001"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#FFF6D6] via-[#F3D480] to-[#DFB24D] text-[#3D0231] border border-[#FFFDF8] px-5 py-2 rounded-full text-xs font-extrabold uppercase tracking-wider transition-all shadow-md"
            >
              <ShieldCheck className="w-4 h-4" /> Admin Dashboard ↗
            </a>
          )}
          <button
            onClick={() => {
              logout();
              router.push('/');
            }}
            className="inline-flex items-center gap-2 border border-[#E7C065]/75 bg-white/10 hover:bg-rose-950/75 text-[#FCE8A8] px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" /> Sign Out
          </button>
        </div>
      </InnerPageBanner>

      {/* 2. MAIN ACCOUNT CONTENT */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-12 pb-24 lg:pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Navigation Tabs Sidebar */}
          <aside className="space-y-2.5">
            <button
              onClick={() => setActiveTab('overview')}
              className={`w-full flex items-center gap-3 px-5 py-3.5 rounded-2xl text-xs font-extrabold uppercase tracking-wider transition-all text-left shadow-xs cursor-pointer ${
                activeTab === 'overview'
                  ? 'bg-gradient-to-r from-[#7B0A60] to-[#4A0238] text-[#FCE8A8] border-[1.5px] border-[#E7C065]'
                  : 'bg-white text-[#4A0D3F] hover:border-[#720156] border-[1.5px] border-[#E2BF71]'
              }`}
            >
              <UserIcon className="w-4 h-4 text-[#C8942D]" /> Profile Overview
            </button>

            <Link
              href="/account/orders"
              className="w-full flex items-center justify-between px-5 py-3.5 rounded-2xl text-xs font-extrabold uppercase tracking-wider bg-white text-[#4A0D3F] hover:border-[#720156] border-[1.5px] border-[#E2BF71] transition-all shadow-xs"
            >
              <span className="flex items-center gap-3">
                <Package className="w-4 h-4 text-[#C8942D]" /> My Orders
              </span>
              <ChevronRight className="w-3.5 h-3.5 text-[#9A7228]" />
            </Link>

            <Link
              href="/track-order"
              className="w-full flex items-center justify-between px-5 py-3.5 rounded-2xl text-xs font-extrabold uppercase tracking-wider bg-white text-[#4A0D3F] hover:border-[#720156] border-[1.5px] border-[#E2BF71] transition-all shadow-xs"
            >
              <span className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-[#C8942D]" /> Live Tracking
              </span>
              <ChevronRight className="w-3.5 h-3.5 text-[#9A7228]" />
            </Link>

            <Link
              href="/wishlist"
              className="w-full flex items-center justify-between px-5 py-3.5 rounded-2xl text-xs font-extrabold uppercase tracking-wider bg-white text-[#4A0D3F] hover:border-[#720156] border-[1.5px] border-[#E2BF71] transition-all shadow-xs"
            >
              <span className="flex items-center gap-3">
                <Heart className="w-4 h-4 text-[#C8942D]" /> Wishlist
              </span>
              <ChevronRight className="w-3.5 h-3.5 text-[#9A7228]" />
            </Link>

            <button
              onClick={() => setActiveTab('password')}
              className={`w-full flex items-center gap-3 px-5 py-3.5 rounded-2xl text-xs font-extrabold uppercase tracking-wider transition-all text-left shadow-xs cursor-pointer ${
                activeTab === 'password'
                  ? 'bg-gradient-to-r from-[#7B0A60] to-[#4A0238] text-[#FCE8A8] border-[1.5px] border-[#E7C065]'
                  : 'bg-white text-[#4A0D3F] hover:border-[#720156] border-[1.5px] border-[#E2BF71]'
              }`}
            >
              <KeyRound className="w-4 h-4 text-[#C8942D]" /> Security &amp; Password
            </button>
          </aside>

          {/* Tab Content Panel */}
          <main className="lg:col-span-3">
            {activeTab === 'overview' && (
              <div className="space-y-8">
                {/* Profile Card */}
                <div className="atelier-card-sheen bg-white rounded-[24px] p-6 sm:p-8 border-[1.5px] border-[#E2BF71] shadow-[0_14px_34px_-8px_rgba(128,88,32,0.14)] space-y-6">
                  <h3 className="font-serif text-xl font-bold text-[#4A0D3F] border-b border-[#E6C574]/50 pb-3">
                    Patron Particulars
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
                    <div className="p-4 rounded-2xl bg-[#FFFDF8] border border-[#E2BF71]">
                      <span className="text-[#9A7228] font-bold uppercase tracking-wider text-[10px] block">
                        Full Name
                      </span>
                      <strong className="text-[#4A0D3F] text-sm mt-1 block font-serif">
                        {user.firstName} {user.lastName}
                      </strong>
                    </div>
                    <div className="p-4 rounded-2xl bg-[#FFFDF8] border border-[#E2BF71]">
                      <span className="text-[#9A7228] font-bold uppercase tracking-wider text-[10px] block">
                        Registered Email
                      </span>
                      <strong className="text-[#4A0D3F] text-sm mt-1 block">
                        {user.email}
                      </strong>
                    </div>
                    <div className="p-4 rounded-2xl bg-[#FFFDF8] border border-[#E2BF71]">
                      <span className="text-[#9A7228] font-bold uppercase tracking-wider text-[10px] block">
                        Mobile Contact
                      </span>
                      <strong className="text-[#4A0D3F] text-sm mt-1 block font-mono">
                        {user.phone || 'Not provided'}
                      </strong>
                    </div>
                    <div className="p-4 rounded-2xl bg-gradient-to-r from-[#7B0A60] to-[#4A0238] border border-[#E7C065]">
                      <span className="text-[#FCE8A8]/85 font-bold uppercase tracking-wider text-[10px] block">
                        Membership Tier
                      </span>
                      <strong className="text-[#FCE8A8] text-sm mt-1 block font-serif font-bold">
                        ✦ NALMARA Royal Patron
                      </strong>
                    </div>
                  </div>
                </div>

                {/* Recent Orders Preview */}
                <div className="atelier-card-sheen bg-white rounded-[24px] p-6 sm:p-8 border-[1.5px] border-[#E2BF71] shadow-[0_14px_34px_-8px_rgba(128,88,32,0.14)] space-y-6">
                  <div className="flex items-center justify-between border-b border-[#E6C574]/50 pb-3">
                    <h3 className="font-serif text-xl font-bold text-[#4A0D3F]">
                      Recent Orders
                    </h3>
                    <Link
                      href="/account/orders"
                      className="text-xs font-extrabold uppercase tracking-wider text-[#720156] hover:underline flex items-center gap-1"
                    >
                      View All Orders <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  {recentOrders.length === 0 ? (
                    <div className="text-center py-10 space-y-2">
                      <p className="text-xs text-[#4A3243]">No recent orders found.</p>
                      <Link
                        href="/shop"
                        className="inline-block text-xs font-extrabold text-[#720156] underline"
                      >
                        Start Exploring Collections →
                      </Link>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {recentOrders.map((ord) => (
                        <div
                          key={ord._id}
                          className="p-4 rounded-2xl border border-[#E2BF71] bg-[#FFFDF8] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs"
                        >
                          <div>
                            <span className="font-mono font-extrabold text-[#4A0D3F]">
                              #{ord.orderNumber || ord._id.slice(-8).toUpperCase()}
                            </span>
                            <p className="text-[#6B4A60] text-[11px] mt-0.5">
                              {new Date(ord.createdAt).toLocaleDateString('en-IN', {
                                day: 'numeric',
                                month: 'short',
                                year: 'numeric',
                              })}
                            </p>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-gradient-to-b from-[#7B0A60] to-[#4A0238] text-[#FCE8A8] border border-[#E7C065]">
                              {ord.orderStatus}
                            </span>
                            <span className="font-extrabold text-[#4A0D3F] font-serif text-sm">
                              {formatCurrency(ord.totalAmount ?? ord.total ?? 0)}
                            </span>
                            <Link
                              href={`/account/orders/${ord._id}`}
                              className="text-xs font-extrabold text-[#720156] hover:underline"
                            >
                              Details →
                            </Link>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'password' && (
              <div className="atelier-card-sheen bg-white rounded-[24px] p-6 sm:p-8 border-[1.5px] border-[#E2BF71] shadow-[0_14px_34px_-8px_rgba(128,88,32,0.14)] space-y-6">
                <h3 className="font-serif text-xl font-bold text-[#4A0D3F] border-b border-[#E6C574]/50 pb-3">
                  Change Password
                </h3>
                <form onSubmit={handleChangePassword} className="space-y-4 max-w-md">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#4A0D3F] mb-1.5">
                      Current Password
                    </label>
                    <input
                      type="password"
                      required
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-[#FFFDF8] border border-[#DFBE76]/80 rounded-xl py-3 px-4 text-xs focus:outline-none focus:border-[#720156] text-[#2B1726]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#4A0D3F] mb-1.5">
                      New Password
                    </label>
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Minimum 6 characters"
                      className="w-full bg-[#FFFDF8] border border-[#DFBE76]/80 rounded-xl py-3 px-4 text-xs focus:outline-none focus:border-[#720156] text-[#2B1726]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#4A0D3F] mb-1.5">
                      Confirm New Password
                    </label>
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={confirmNewPassword}
                      onChange={(e) => setConfirmNewPassword(e.target.value)}
                      placeholder="Repeat new password"
                      className="w-full bg-[#FFFDF8] border border-[#DFBE76]/80 rounded-xl py-3 px-4 text-xs focus:outline-none focus:border-[#720156] text-[#2B1726]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isChangingPassword}
                    className="royal-btn-shine bg-gradient-to-b from-[#7B0A60] to-[#4A0238] text-white border border-[#E7C065] py-3.5 px-7 rounded-full text-xs font-bold uppercase tracking-[0.18em] shadow-md transition-all disabled:opacity-50 mt-2 cursor-pointer"
                  >
                    {isChangingPassword ? 'Updating...' : 'Update Password'}
                  </button>
                </form>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
