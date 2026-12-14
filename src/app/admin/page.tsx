'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  IndianRupee,
  Package,
  Users,
  ShoppingBag,
  AlertTriangle,
  Clock,
  TrendingUp,
  ArrowRight,
  Plus,
} from 'lucide-react';
import { api } from '../../lib/api';
import { useAuthStore } from '../../store/authStore';
import { formatCurrency } from '../../lib/utils';
import { InnerPageBanner } from '../../components/layout/InnerPageBanner';

export default function AdminDashboardPage() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading: authLoading, checkAuth } = useAuthStore();
  const [analytics, setAnalytics] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  useEffect(() => {
    if (!authLoading && (!isAuthenticated || user?.role !== 'admin')) {
      router.push('/login?redirect=/admin');
    }
  }, [authLoading, isAuthenticated, user, router]);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        setIsLoading(true);
        const res = await api.get('/admin/analytics');
        if (res.data?.success && res.data.data) {
          setAnalytics(res.data.data);
        }
      } catch (error) {
        console.error('Failed to load analytics:', error);
      } finally {
        setIsLoading(false);
      }
    };

    if (user?.role === 'admin') {
      fetchAnalytics();
    }
  }, [user]);

  if (authLoading || isLoading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center text-[#5B4152]"
        style={{
          background:
            'radial-gradient(ellipse 80% 70% at 50% 42%, #FFFDF8 0%, #FDF5E6 56%, #F6E6C9 100%)',
        }}
      >
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 rounded-full border-2 border-transparent border-t-[#E2BF71] border-b-[#720156] animate-spin" />
          <p className="font-serif font-semibold text-[#4A0D3F]">Loading Nalmara Admin Console...</p>
        </div>
      </div>
    );
  }

  const { metrics, salesChart, recentOrders, lowStockProducts } = analytics || {
    metrics: {
      totalRevenue: 0,
      totalOrders: 0,
      totalCustomers: 0,
      totalProducts: 0,
      pendingOrders: 0,
      lowStockCount: 0,
    },
    salesChart: [],
    recentOrders: [],
    lowStockProducts: [],
  };

  const statCards = [
    {
      title: 'Total Revenue',
      value: formatCurrency(metrics.totalRevenue || 0),
      icon: IndianRupee,
      color: 'text-emerald-700',
      bg: 'bg-emerald-50 border-emerald-200',
    },
    {
      title: 'Total Orders',
      value: metrics.totalOrders,
      icon: Package,
      color: 'text-[#9B6D1B]',
      bg: 'bg-[#FAF3E6] border-[#E2BF71]/75',
    },
    {
      title: 'Registered Clients',
      value: metrics.totalCustomers,
      icon: Users,
      color: 'text-[#720156]',
      bg: 'bg-[#FDF4FA] border-[#E2BF71]/75',
    },
    {
      title: 'Active Products',
      value: metrics.totalProducts,
      icon: ShoppingBag,
      color: 'text-[#4A0D3F]',
      bg: 'bg-[#FAF3E6] border-[#E2BF71]/75',
    },
    {
      title: 'Pending Orders',
      value: metrics.pendingOrders,
      icon: Clock,
      color: 'text-amber-700',
      bg: 'bg-amber-50 border-amber-200',
    },
    {
      title: 'Low Stock Alerts',
      value: metrics.lowStockCount,
      icon: AlertTriangle,
      color: 'text-rose-700',
      bg: 'bg-rose-50 border-rose-200',
    },
  ];

  return (
    <div
      className="relative min-h-screen text-[#2B1726] overflow-x-clip"
      style={{
        background:
          'radial-gradient(ellipse 80% 70% at 50% 42%, #FFFDF8 0%, #FDF5E6 56%, #F6E6C9 100%)',
      }}
    >
      <InnerPageBanner
        badge="NALMARA FASHION • EXECUTIVE SUITE"
        title="Royal Operations"
        titleHighlight="Command"
        subtitle="Real-time boutique revenue analytics, order pipelines, and storefront inventory thresholds."
        breadcrumb={[{ label: 'Admin Console' }]}
      >
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3 text-xs">
          <Link
            href="/admin/products"
            className="royal-btn-shine bg-gradient-to-r from-[#FFF6D6] via-[#F3D480] to-[#DFB24D] hover:brightness-105 text-[#3D0231] border border-[#FFFDF8] px-5 py-2.5 rounded-full font-extrabold uppercase tracking-wider shadow-md inline-flex items-center gap-1.5 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Manage Products</span>
          </Link>
          <Link
            href="/admin/orders"
            className="bg-white/10 hover:bg-white/20 text-[#FCE8A8] border border-[#E7C065]/75 px-5 py-2.5 rounded-full font-bold uppercase tracking-wider transition-colors"
          >
            Manage Orders
          </Link>
          <Link
            href="/admin/coupons"
            className="bg-white/10 hover:bg-white/20 text-[#FCE8A8] border border-[#E7C065]/75 px-5 py-2.5 rounded-full font-bold uppercase tracking-wider transition-colors"
          >
            Coupons
          </Link>
        </div>
      </InnerPageBanner>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-20 space-y-8">
        {/* 1. Stat Cards Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {statCards.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div
                key={i}
                className="atelier-card-sheen p-5 bg-white rounded-[22px] border-[1.5px] border-[#E2BF71] hover:border-[#C8942D] shadow-[0_14px_34px_-8px_rgba(128,88,32,0.14)] flex flex-col justify-between transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-center justify-between mb-3 gap-2">
                  <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#6F4B62]">
                    {stat.title}
                  </span>
                  <div className={`p-2 rounded-xl border ${stat.bg} ${stat.color} shrink-0`}>
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
                <span className="text-xl sm:text-2xl font-serif font-bold text-[#4A0D3F]">
                  {stat.value}
                </span>
              </div>
            );
          })}
        </div>

        {/* 2. Sales Analytics Visualizer */}
        <div className="atelier-card-sheen p-6 sm:p-8 bg-white rounded-[24px] border-[1.5px] border-[#E2BF71] shadow-[0_14px_34px_-8px_rgba(128,88,32,0.14)] space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-[11px] uppercase font-bold tracking-[0.18em] text-[#9B6D1B]">
                Financial Performance
              </span>
              <h3 className="text-xl font-serif font-bold text-[#4A0D3F] mt-0.5">
                Sales Volume (Past 7 Days)
              </h3>
            </div>
            <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5" /> Healthy Flow
            </span>
          </div>

          <div className="h-52 flex items-end justify-between gap-2 pt-6 border-b border-[#E2BF71]/50">
            {salesChart.map((day: any, idx: number) => {
              const maxVal = Math.max(...salesChart.map((d: any) => d.sales || 0), 100);
              const heightPercent = Math.max(15, (day.sales / maxVal) * 100);

              return (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 group">
                  <span className="text-[10px] font-mono font-bold text-[#4A0D3F] opacity-0 group-hover:opacity-100 transition-opacity">
                    {formatCurrency(day.sales)}
                  </span>
                  <div
                    className="w-full max-w-[52px] bg-gradient-to-t from-[#4A0D3F] via-[#720156] to-[#E2BF71] group-hover:from-[#3D0231] group-hover:to-[#FCE8A8] rounded-t-xl transition-all duration-300 shadow-xs"
                    style={{ height: `${heightPercent}%` }}
                  />
                  <span className="text-[10px] font-mono font-semibold text-[#6F4B62] truncate w-full text-center">
                    {(day?.date || '').slice(5)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* 3. Recent Orders + Low Stock Alerts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="p-6 bg-white rounded-[24px] border-[1.5px] border-[#E2BF71] shadow-[0_14px_34px_-8px_rgba(128,88,32,0.14)] space-y-4">
            <div className="flex items-center justify-between border-b border-[#EEDDBB]/70 pb-3">
              <h3 className="font-serif font-bold text-lg text-[#4A0D3F]">
                Recent Transactions
              </h3>
              <Link
                href="/admin/orders"
                className="text-xs font-bold text-[#720156] hover:text-[#4A0D3F] inline-flex items-center gap-1"
              >
                <span>All Orders</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="divide-y divide-[#EFE2C6]/65 text-xs">
              {recentOrders.map((order: any) => (
                <div key={order._id} className="py-3 flex items-center justify-between gap-3">
                  <div>
                    <span className="font-mono font-bold text-[#4A0D3F] block">
                      {order.orderNumber}
                    </span>
                    <span className="text-[#5B4152]">
                      {order.shippingAddress?.fullName || 'Customer'} • {order.items?.length || 0} items
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-[#4A0D3F] block">
                      {formatCurrency(order.total)}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${
                        order.paymentStatus === 'Paid'
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : 'bg-[#FAF3E6] text-[#9B6D1B] border-[#E2BF71]/70'
                      }`}
                    >
                      {order.paymentStatus}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 bg-white rounded-[24px] border-[1.5px] border-[#E2BF71] shadow-[0_14px_34px_-8px_rgba(128,88,32,0.14)] space-y-4">
            <div className="flex items-center justify-between border-b border-[#EEDDBB]/70 pb-3">
              <div className="flex items-center gap-2 text-rose-700 font-serif font-bold text-lg">
                <AlertTriangle className="w-5 h-5" /> Low Inventory Watch
              </div>
              <Link
                href="/admin/products"
                className="text-xs font-bold text-[#720156] hover:text-[#4A0D3F] inline-flex items-center gap-1"
              >
                <span>Restock</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="divide-y divide-[#EFE2C6]/65 text-xs">
              {lowStockProducts.length === 0 ? (
                <p className="text-[#6F4B62] py-6 text-center">All inventory levels are optimal.</p>
              ) : (
                lowStockProducts.map((prod: any) => (
                  <div key={prod._id} className="py-3 flex items-center justify-between gap-3">
                    <div>
                      <h4 className="font-semibold text-[#4A0D3F] line-clamp-1">
                        {prod.name}
                      </h4>
                      <span className="font-mono text-[#8A6020] text-[11px]">{prod.sku}</span>
                    </div>
                    <span className="bg-rose-50 text-rose-700 border border-rose-200 font-bold px-2.5 py-1 rounded-full text-xs">
                      {prod.stock} units left
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
