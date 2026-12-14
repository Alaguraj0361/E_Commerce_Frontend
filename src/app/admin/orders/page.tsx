'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  X,
  Edit2,
  Loader2,
} from 'lucide-react';
import { api } from '../../../lib/api';
import { Order } from '../../../types';
import { formatCurrency } from '../../../lib/utils';
import { toast } from 'sonner';
import { InnerPageBanner } from '../../../components/layout/InnerPageBanner';

const STATUSES = [
  'Pending',
  'Confirmed',
  'Processing',
  'Packed',
  'Shipped',
  'Delivered',
  'Cancelled',
];

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedStatus, setSelectedStatus] = useState('');
  const [search, setSearch] = useState('');

  // Status update modal
  const [activeOrder, setActiveOrder] = useState<Order | null>(null);
  const [newStatus, setNewStatus] = useState('');
  const [trackingNumber, setTrackingNumber] = useState('');
  const [note, setNote] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);

  const fetchOrders = async () => {
    try {
      setIsLoading(true);
      const params = new URLSearchParams();
      if (selectedStatus) params.set('status', selectedStatus);
      if (search) params.set('search', search);

      const res = await api.get(`/orders/admin/all?${params.toString()}`);
      if (res.data?.success && res.data.data) {
        setOrders(res.data.data);
      }
    } catch (error) {
      console.error('Failed to load orders:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [selectedStatus, search]);

  const handleOpenStatusModal = (order: Order) => {
    setActiveOrder(order);
    setNewStatus(order.orderStatus);
    setTrackingNumber(order.trackingNumber || '');
    setNote('');
  };

  const handleUpdateStatus = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeOrder) return;

    setIsUpdating(true);
    try {
      const res = await api.put(`/orders/admin/${activeOrder._id}/status`, {
        orderStatus: newStatus,
        trackingNumber,
        note,
      });

      if (res.data?.success) {
        toast.success(`Order ${activeOrder.orderNumber} updated to ${newStatus}`);
        setActiveOrder(null);
        fetchOrders();
      }
    } catch (error: any) {
      toast.error(error.customMessage || 'Failed to update order status');
    } finally {
      setIsUpdating(false);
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
        badge="NALMARA FASHION • DISPATCH"
        title="Order Fulfillment &"
        titleHighlight="Dispatch"
        subtitle={`Tracking ${orders.length} boutique orders across Tamil Nadu & Pan-India.`}
        breadcrumb={[
          { label: 'Admin Console', href: '/admin' },
          { label: 'Orders' },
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

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="bg-[#FFFDF8] border border-[#E7C065] rounded-full px-5 py-2.5 text-xs font-bold text-[#4A0D3F] focus:outline-none cursor-pointer shadow-sm"
          >
            <option value="">All Fulfillment Statuses</option>
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </InnerPageBanner>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-20 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by Order ID or customer name..."
            className="w-full max-w-md bg-white border-[1.5px] border-[#E2BF71] rounded-full py-2.5 px-5 text-xs text-[#2B1726] placeholder:text-[#8A7582] focus:outline-none focus:border-[#720156] shadow-2xs"
          />
        </div>

        {/* Orders Table */}
        <div className="bg-white rounded-[24px] border-[1.5px] border-[#E2BF71] overflow-hidden shadow-[0_14px_34px_-8px_rgba(128,88,32,0.14)]">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF3E6] uppercase text-[#720156] font-bold tracking-wider border-b border-[#E2BF71]/60">
                <tr>
                  <th className="py-4 px-6">Order ID</th>
                  <th className="py-4 px-6">Customer</th>
                  <th className="py-4 px-6">Date</th>
                  <th className="py-4 px-6">Items</th>
                  <th className="py-4 px-6">Total</th>
                  <th className="py-4 px-6">Payment</th>
                  <th className="py-4 px-6">Fulfillment</th>
                  <th className="py-4 px-6 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFE2C6]/65">
                {isLoading ? (
                  <tr>
                    <td colSpan={8} className="py-12 text-center text-[#6F4B62]">
                      Loading order records...
                    </td>
                  </tr>
                ) : orders.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="py-12 text-center text-[#6F4B62]">
                      No orders matching this filter.
                    </td>
                  </tr>
                ) : (
                  orders.map((order) => (
                    <tr key={order._id} className="hover:bg-[#FFFDF8] transition-colors">
                      <td className="py-4 px-6 font-mono font-bold text-[#4A0D3F]">
                        {order.orderNumber}
                      </td>
                      <td className="py-4 px-6">
                        <p className="font-serif font-semibold text-[#4A0D3F]">
                          {order.shippingAddress?.fullName || 'Customer'}
                        </p>
                        <p className="text-[11px] text-[#6F4B62]">
                          {order.shippingAddress?.city}, {order.shippingAddress?.country}
                        </p>
                      </td>
                      <td className="py-4 px-6 text-[#5B4152]">
                        {new Date(order.createdAt).toLocaleDateString('en-IN', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </td>
                      <td className="py-4 px-6 text-[#5B4152]">
                        {order.items?.length || 0} items
                      </td>
                      <td className="py-4 px-6 font-bold text-[#4A0D3F]">
                        {formatCurrency(order.total)}
                      </td>
                      <td className="py-4 px-6">
                        <span
                          className={`font-bold px-2.5 py-0.5 rounded-full text-[10px] border ${
                            order.paymentStatus === 'Paid'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : 'bg-[#FAF3E6] text-[#9B6D1B] border-[#E2BF71]'
                          }`}
                        >
                          {order.paymentStatus}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <span
                          className={`font-bold px-2.5 py-0.5 rounded-full text-[10px] border ${
                            order.orderStatus === 'Delivered'
                              ? 'bg-[#720156] text-[#FCE8A8] border-[#E2BF71]'
                              : 'bg-[#FDF4FA] text-[#4A0D3F] border-[#E2BF71]/80'
                          }`}
                        >
                          {order.orderStatus}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-right">
                        <button
                          onClick={() => handleOpenStatusModal(order)}
                          className="px-3 py-1.5 rounded-full border border-[#E2BF71] bg-[#FAF3E6] hover:bg-[#720156] hover:text-[#FCE8A8] text-[#4A0D3F] font-semibold text-[11px] inline-flex items-center gap-1.5 ml-auto transition-colors"
                        >
                          <Edit2 className="w-3.5 h-3.5" /> Update Status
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

      {/* Status Update Modal */}
      {activeOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-[#2B0021]/60 backdrop-blur-sm"
            onClick={() => setActiveOrder(null)}
          />

          <div className="relative bg-[#FFFDF8] max-w-md w-full rounded-[28px] shadow-2xl border-[1.5px] border-[#E2BF71] overflow-hidden z-10">
            <div
              className="flex items-center justify-between px-6 py-5 text-white border-b border-[#E2BF71]/60"
              style={{
                background: 'linear-gradient(135deg, #3D0231 0%, #580142 52%, #2B0021 100%)',
              }}
            >
              <div>
                <h3 className="text-base font-serif font-bold text-white">
                  Update Order Status
                </h3>
                <p className="text-xs text-[#FCE8A8] font-mono mt-0.5">
                  {activeOrder.orderNumber}
                </p>
              </div>
              <button
                onClick={() => setActiveOrder(null)}
                className="p-1.5 rounded-xl text-[#FCE8A8] hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleUpdateStatus} className="p-6 sm:p-7 space-y-4 text-xs">
              <div>
                <label className="block font-bold uppercase tracking-wider text-[#720156] mb-1.5">
                  Fulfillment Status
                </label>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value)}
                  className="w-full bg-white border border-[#E2BF71] rounded-xl p-3 text-sm text-[#2B1726] focus:outline-none focus:border-[#720156] cursor-pointer"
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold uppercase tracking-wider text-[#720156] mb-1.5">
                  Courier Tracking Number (Optional)
                </label>
                <input
                  type="text"
                  value={trackingNumber}
                  onChange={(e) => setTrackingNumber(e.target.value)}
                  placeholder="e.g. DTDC-8829104"
                  className="w-full bg-white border border-[#E2BF71] rounded-xl p-3 text-sm text-[#2B1726] font-mono focus:outline-none focus:border-[#720156]"
                />
              </div>

              <div>
                <label className="block font-bold uppercase tracking-wider text-[#720156] mb-1.5">
                  Timeline Milestone Note (Optional)
                </label>
                <input
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="e.g. Package dispatched from Thoothukudi"
                  className="w-full bg-white border border-[#E2BF71] rounded-xl p-3 text-sm text-[#2B1726] focus:outline-none focus:border-[#720156]"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#EEDDBB]">
                <button
                  type="button"
                  onClick={() => setActiveOrder(null)}
                  className="px-5 py-2.5 rounded-full border border-[#E2BF71] text-[#5B4152] hover:bg-[#FAF3E6] text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isUpdating}
                  className="royal-btn-shine bg-gradient-to-b from-[#7B0A60] via-[#5B0446] to-[#3A012C] border border-[#E7C065] text-white px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider hover:brightness-110 disabled:opacity-50 flex items-center gap-2 shadow-sm"
                >
                  {isUpdating && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  Save Status
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
