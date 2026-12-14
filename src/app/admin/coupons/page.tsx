'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Plus,
  Trash2,
  ArrowLeft,
  X,
  Loader2,
} from 'lucide-react';
import { api } from '../../../lib/api';
import { Coupon } from '../../../types';
import { formatCurrency } from '../../../lib/utils';
import { toast } from 'sonner';
import { InnerPageBanner } from '../../../components/layout/InnerPageBanner';

export default function AdminCouponsPage() {
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const [formData, setFormData] = useState({
    code: '',
    discountType: 'percentage' as 'percentage' | 'fixed',
    discountValue: 15,
    minimumOrderAmount: 999,
    maximumDiscount: 500,
    expiryDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
    usageLimit: 500,
    perUserLimit: 1,
    isActive: true,
  });

  const fetchCoupons = async () => {
    try {
      setIsLoading(true);
      const res = await api.get('/coupons');
      if (res.data?.success && res.data.data) {
        setCoupons(res.data.data);
      }
    } catch (error) {
      console.error('Failed to load coupons:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCoupons();
  }, []);

  const handleDeleteCoupon = async (id: string) => {
    if (!confirm('Are you sure you want to deactivate this coupon?')) return;
    try {
      const res = await api.delete(`/coupons/${id}`);
      if (res.data?.success) {
        toast.success('Coupon removed');
        setCoupons(coupons.filter((c) => c._id !== id));
      }
    } catch (error: any) {
      toast.error(error.customMessage || 'Failed to delete coupon');
    }
  };

  const handleCreateCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const res = await api.post('/coupons', {
        ...formData,
        code: formData.code.toUpperCase(),
        discountValue: Number(formData.discountValue),
        minimumOrderAmount: Number(formData.minimumOrderAmount),
        maximumDiscount: formData.maximumDiscount ? Number(formData.maximumDiscount) : undefined,
        usageLimit: Number(formData.usageLimit),
        perUserLimit: Number(formData.perUserLimit),
      });

      if (res.data?.success) {
        toast.success(`Coupon ${formData.code} activated`);
        setIsModalOpen(false);
        fetchCoupons();
      }
    } catch (error: any) {
      toast.error(error.customMessage || 'Failed to create coupon');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div
      className="relative min-h-screen text-[#2B1726] overflow-x-clip"
      style={{
        background:
          'radial-gradient(ellipse 80% 70% at 50% 42%, #FFFDF8 0%, #FDF5E6 56%, #F6E6C9 100%)',
      }}
    >
      <InnerPageBanner
        badge="NALMARA FASHION • OFFERS"
        title="Promotional"
        titleHighlight="Coupons"
        subtitle="Manage active boutique discount codes, festive offers, and redemption limits."
        breadcrumb={[
          { label: 'Admin Console', href: '/admin' },
          { label: 'Coupons' },
        ]}
      >
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-[#FCE8A8] border border-[#E7C065]/75 text-xs font-bold uppercase tracking-wider transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Dashboard</span>
          </Link>
          <button
            onClick={() => setIsModalOpen(true)}
            className="royal-btn-shine inline-flex items-center gap-2 bg-gradient-to-r from-[#FFF6D6] via-[#F3D480] to-[#DFB24D] hover:brightness-105 text-[#3D0231] border border-[#FFFDF8] px-6 py-2.5 rounded-full text-xs font-extrabold uppercase tracking-wider shadow-md transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Create Coupon</span>
          </button>
        </div>
      </InnerPageBanner>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-20">
        {/* Coupons Table */}
        <div className="bg-white rounded-[24px] border-[1.5px] border-[#E2BF71] overflow-hidden shadow-[0_14px_34px_-8px_rgba(128,88,32,0.14)]">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF3E6] uppercase text-[#720156] font-bold tracking-wider border-b border-[#E2BF71]/60">
                <tr>
                  <th className="py-4 px-6">Coupon Code</th>
                  <th className="py-4 px-6">Benefit</th>
                  <th className="py-4 px-6">Min Order</th>
                  <th className="py-4 px-6">Expiry Date</th>
                  <th className="py-4 px-6">Redemptions</th>
                  <th className="py-4 px-6">Status</th>
                  <th className="py-4 px-6 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFE2C6]/65">
                {isLoading ? (
                  <tr>
                    <td colSpan={7} className="py-12 text-center text-[#6F4B62]">
                      Loading coupon catalog...
                    </td>
                  </tr>
                ) : coupons.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-12 text-center text-[#6F4B62]">
                      No active promotional coupons.
                    </td>
                  </tr>
                ) : (
                  coupons.map((c) => (
                    <tr key={c._id} className="hover:bg-[#FFFDF8] transition-colors">
                      <td className="py-4 px-6 font-mono font-bold text-[#4A0D3F] text-sm">
                        {c.code}
                      </td>
                      <td className="py-4 px-6 font-semibold text-emerald-700">
                        {c.discountType === 'percentage'
                          ? `${c.discountValue}% OFF`
                          : `${formatCurrency(c.discountValue)} OFF`}
                      </td>
                      <td className="py-4 px-6 text-[#5B4152]">
                        {formatCurrency(c.minimumOrderAmount || 0)}
                      </td>
                      <td className="py-4 px-6 text-[#5B4152]">
                        {new Date(c.expiryDate).toLocaleDateString('en-IN')}
                      </td>
                      <td className="py-4 px-6 text-[#5B4152] font-mono">
                        {c.usedCount} / {c.usageLimit || '∞'}
                      </td>
                      <td className="py-4 px-6">
                        <span
                          className={`font-bold px-2.5 py-0.5 rounded-full text-[10px] border ${
                            c.isActive
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : 'bg-[#FAF3E6] text-[#6F4B62] border-[#E2BF71]/70'
                          }`}
                        >
                          {c.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-right">
                        <button
                          onClick={() => handleDeleteCoupon(c._id)}
                          className="p-1.5 rounded-lg hover:bg-rose-50 text-rose-600 transition-colors"
                          aria-label="Delete coupon"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-[#2B0021]/60 backdrop-blur-sm"
            onClick={() => setIsModalOpen(false)}
          />

          <div className="relative bg-[#FFFDF8] max-w-md w-full rounded-[28px] shadow-2xl border-[1.5px] border-[#E2BF71] overflow-hidden z-10">
            <div
              className="flex items-center justify-between px-6 py-5 text-white border-b border-[#E2BF71]/60"
              style={{
                background: 'linear-gradient(135deg, #3D0231 0%, #580142 52%, #2B0021 100%)',
              }}
            >
              <h3 className="text-base font-serif font-bold text-white">
                New Promotion Code
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-xl text-[#FCE8A8] hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateCoupon} className="p-6 sm:p-7 space-y-4 text-xs">
              <div>
                <label className="block font-bold uppercase tracking-wider text-[#720156] mb-1">
                  Coupon Code
                </label>
                <input
                  type="text"
                  required
                  value={formData.code}
                  onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                  placeholder="e.g. FESTIVE15"
                  className="w-full bg-white border border-[#E2BF71] rounded-xl p-3 text-sm text-[#2B1726] font-mono uppercase focus:outline-none focus:border-[#720156]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold uppercase tracking-wider text-[#720156] mb-1">
                    Discount Type
                  </label>
                  <select
                    value={formData.discountType}
                    onChange={(e) =>
                      setFormData({ ...formData, discountType: e.target.value as any })
                    }
                    className="w-full bg-white border border-[#E2BF71] rounded-xl p-3 text-xs text-[#2B1726] focus:outline-none focus:border-[#720156]"
                  >
                    <option value="percentage">Percentage (%)</option>
                    <option value="fixed">Fixed INR (₹)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold uppercase tracking-wider text-[#720156] mb-1">
                    Value ({formData.discountType === 'percentage' ? '%' : '₹'})
                  </label>
                  <input
                    type="number"
                    required
                    value={formData.discountValue}
                    onChange={(e) => setFormData({ ...formData, discountValue: parseFloat(e.target.value) || 0 })}
                    className="w-full bg-white border border-[#E2BF71] rounded-xl p-3 text-xs text-[#2B1726] focus:outline-none focus:border-[#720156]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold uppercase tracking-wider text-[#720156] mb-1">
                    Min Order (₹)
                  </label>
                  <input
                    type="number"
                    value={formData.minimumOrderAmount}
                    onChange={(e) => setFormData({ ...formData, minimumOrderAmount: parseFloat(e.target.value) || 0 })}
                    className="w-full bg-white border border-[#E2BF71] rounded-xl p-3 text-xs text-[#2B1726] focus:outline-none focus:border-[#720156]"
                  />
                </div>

                <div>
                  <label className="block font-bold uppercase tracking-wider text-[#720156] mb-1">
                    Expiry Date
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.expiryDate}
                    onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                    className="w-full bg-white border border-[#E2BF71] rounded-xl p-3 text-xs text-[#2B1726] focus:outline-none focus:border-[#720156]"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#EEDDBB]">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 rounded-full border border-[#E2BF71] text-[#5B4152] hover:bg-[#FAF3E6] text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="royal-btn-shine bg-gradient-to-b from-[#7B0A60] via-[#5B0446] to-[#3A012C] border border-[#E7C065] text-white px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider hover:brightness-110 disabled:opacity-50 flex items-center gap-2 shadow-sm"
                >
                  {isSaving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  Create Promotion
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
