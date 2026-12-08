'use client';

import React, { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { InnerPageBanner } from '@/components/layout/InnerPageBanner';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    enquiryType: 'Silk Sarees & Soft Silk',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const apiUrl =
        process.env.NEXT_PUBLIC_API_URL || 'https://e-commerce-backend-4c4d.onrender.com/api';
      const res = await fetch(`${apiUrl}/contact/enquiry`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Failed to submit message');
      }

      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        enquiryType: 'Silk Sarees & Soft Silk',
        message: '',
      });
    } catch (err: unknown) {
      const errorObj = err as Error;
      console.error('Enquiry Error:', errorObj);
      setError(errorObj.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FCFBFD] text-[#1E1326]">
      <InnerPageBanner
        title="Get In"
        titleHighlight="Touch"
        badge="THOOTHUKUDI BOUTIQUE"
        subtitle="Need live saree photos, custom blouse stitching guidance, bulk wedding orders, or order tracking? Connect directly with our team."
        breadcrumb={[{ label: 'Contact Us' }]}
      >
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <a
            href="https://wa.me/916383163609?text=Hello%20NALMARA%20FASHION,%20I%20have%20an%20enquiry"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#EFE1BD] hover:bg-[#F7EED7] text-[#580142] font-semibold text-xs sm:text-sm transition-colors"
          >
            <MessageSquare className="w-4 h-4 shrink-0" />
            <span>Chat on WhatsApp</span>
          </a>
          <a
            href="tel:+916383163609"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-[#F7EED7] border border-[#D6B676]/45 font-semibold text-xs sm:text-sm transition-colors"
          >
            <Phone className="w-3.5 h-3.5 shrink-0" />
            <span>Call +91 63831 63609</span>
          </a>
        </div>
      </InnerPageBanner>

      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A28142]">
                Customer Support
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#1E1326]">
                Happy to Help <span className="italic font-normal text-[#720156]">You</span>
              </h2>
              <p className="text-sm text-[#5B4E66] leading-relaxed">
                Message us on WhatsApp to see live saree photos, check stock, or discuss custom stitching measurements.
              </p>
            </div>

            <div className="space-y-3.5">
              <div className="bg-white p-5 rounded-2xl border border-[#EAE2F0] shadow-subtle flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#F7F3FA] border border-[#E5DBEE] text-[#720156] flex items-center justify-center flex-shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="space-y-1">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#9A7A3E] font-semibold">
                    Phone &amp; WhatsApp
                  </p>
                  <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-[#1E1326]">
                    <a href="tel:+916383163609" className="hover:text-[#720156] transition-colors">
                      +91 63831 63609
                    </a>
                    <span className="text-[#D6B676]">|</span>
                    <a href="tel:+917871207631" className="hover:text-[#720156] transition-colors">
                      +91 78712 07631
                    </a>
                  </div>
                  <a
                    href="https://wa.me/916383163609?text=Hello%20NALMARA%20FASHION,%20I%20would%20like%20to%20see%20your%20saree%20collections."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-emerald-700 font-semibold hover:underline pt-0.5"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#EAE2F0] shadow-subtle flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#F7F3FA] border border-[#E5DBEE] text-[#720156] flex items-center justify-center flex-shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="space-y-1">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#9A7A3E] font-semibold">
                    Email &amp; Social
                  </p>
                  <a
                    href="mailto:support@nalmarafashion.com"
                    className="text-sm font-semibold text-[#1E1326] hover:text-[#720156] transition-colors block"
                  >
                    support@nalmarafashion.com
                  </a>
                  <a
                    href="https://www.instagram.com/nalmarafashion"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-xs text-[#720156] font-semibold hover:underline"
                  >
                    Instagram: @nalmarafashion
                  </a>
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#EAE2F0] shadow-subtle flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#F7F3FA] border border-[#E5DBEE] text-[#720156] flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="space-y-1">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#9A7A3E] font-semibold">
                    Boutique Location
                  </p>
                  <p className="text-sm text-[#1E1326] font-semibold">NALMARA FASHION</p>
                  <p className="text-xs text-[#5B4E66] leading-relaxed">
                    Q4R8+3FC, 3rd Mile, Near Bus Stop, Thoothukudi, 628008
                  </p>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Q4R8%2B3FC,+3rd+Mile,+Near+Bus+Stop,+Thoothukudi,+628008"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-xs text-[#720156] font-semibold hover:underline pt-1"
                  >
                    Open in Google Maps →
                  </a>
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#EAE2F0] shadow-subtle flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#F7F3FA] border border-[#E5DBEE] text-[#720156] flex items-center justify-center flex-shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div className="space-y-1">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#9A7A3E] font-semibold">
                    Store Hours
                  </p>
                  <p className="text-sm text-[#1E1326] font-semibold">
                    Monday – Sunday: 9:30 AM – 9:00 PM IST
                  </p>
                  <p className="text-xs text-[#5B4E66]">
                    Live WhatsApp Video Call Saree Selection Available Daily
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl border border-[#EAE2F0] shadow-card p-6 sm:p-10">
              <div className="space-y-1.5 pb-6 border-b border-[#F2ECF7]">
                <p className="text-xs font-semibold text-[#A28142] uppercase tracking-[0.18em]">
                  Send a Message
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[#1E1326]">
                  Quick Enquiry Form
                </h3>
                <p className="text-sm text-[#5B4E66]">
                  Share your details below and our Thoothukudi boutique team will get back to you promptly.
                </p>
              </div>

              {submitted ? (
                <div className="py-12 text-center space-y-4 animate-fade-in">
                  <div className="w-16 h-16 rounded-full bg-[#F7F3FA] border border-[#EAE2F0] text-[#720156] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-serif text-xl font-semibold text-[#1E1326]">
                      Message Sent Successfully!
                    </h4>
                    <p className="text-sm text-[#5B4E66] max-w-md mx-auto leading-relaxed">
                      Thank you for contacting NALMARA FASHION. Our team will reach out to you shortly.
                    </p>
                  </div>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#720156] text-[#F7EED7] text-xs font-semibold cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="pt-6 space-y-5">
                  {error && (
                    <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#2E203B]">
                        Your Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Lakshmi S."
                        className="w-full text-sm px-4 py-3 rounded-xl border border-[#E5DBEE] focus:outline-none focus:border-[#720156] bg-[#FCFBFD] text-[#1E1326]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#2E203B]">
                        Email Address <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. lakshmi@example.com"
                        className="w-full text-sm px-4 py-3 rounded-xl border border-[#E5DBEE] focus:outline-none focus:border-[#720156] bg-[#FCFBFD] text-[#1E1326]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#2E203B]">
                        Mobile / WhatsApp Number <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full text-sm px-4 py-3 rounded-xl border border-[#E5DBEE] focus:outline-none focus:border-[#720156] bg-[#FCFBFD] text-[#1E1326]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#2E203B]">
                        What Are You Looking For? <span className="text-rose-500">*</span>
                      </label>
                      <select
                        value={formData.enquiryType}
                        onChange={(e) => setFormData({ ...formData, enquiryType: e.target.value })}
                        className="w-full text-sm px-4 py-3 rounded-xl border border-[#E5DBEE] focus:outline-none focus:border-[#720156] bg-[#FCFBFD] text-[#1E1326]"
                      >
                        <option value="Silk Sarees & Soft Silk">Silk Sarees &amp; Soft Silk</option>
                        <option value="Wedding & Function Bulk Order">Wedding &amp; Function Bulk Order</option>
                        <option value="Cotton & Daily Wear Sarees">Cotton &amp; Daily Wear Sarees</option>
                        <option value="Salwar Suits & Kurtis">Salwar Suits &amp; Kurtis</option>
                        <option value="Kids Pattu Pavadai & Gowns">Kids Pattu Pavadai &amp; Gowns</option>
                        <option value="Order Tracking & Delivery Help">Order Tracking &amp; Delivery Help</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#2E203B]">
                      Your Message <span className="text-rose-500">*</span>
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us the saree colour, budget, or order question you need help with..."
                      className="w-full text-sm p-4 rounded-xl border border-[#E5DBEE] focus:outline-none focus:border-[#720156] bg-[#FCFBFD] text-[#1E1326]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 px-6 rounded-full bg-[#720156] hover:bg-[#580142] text-[#F7EED7] text-sm font-semibold flex items-center justify-center gap-2 transition-colors disabled:opacity-60 cursor-pointer"
                  >
                    {loading ? (
                      <div className="w-4 h-4 border-2 border-[#F7EED7]/30 border-t-[#F7EED7] rounded-full animate-spin" />
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
