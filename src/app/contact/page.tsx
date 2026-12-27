'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ArrowRight,
  Navigation,
} from 'lucide-react';
import { InnerPageBanner } from '@/components/layout/InnerPageBanner';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    enquiryType: 'Sarees Collection (Silk, Festive & Daily Wear)',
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
        process.env.NEXT_PUBLIC_API_URL || 'https://api.nalmarafashion.com/api';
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
        enquiryType: 'Sarees Collection (Silk, Festive & Daily Wear)',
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
    <div
      className="min-h-screen text-[#2B1726] overflow-x-clip"
      style={{
        background:
          'radial-gradient(ellipse 80% 70% at 50% 42%, #FFFDF8 0%, #FDF5E6 56%, #F6E6C9 100%)',
      }}
    >
      <InnerPageBanner
        title="Get In"
        titleHighlight="Touch"
        badge="THOOTHUKUDI BOUTIQUE"
        image="/images/nalmara/hd/hero_stage_clean_desktop.jpg"
        subtitle="Need live saree photos, custom blouse stitching guidance, bulk wedding orders, or order tracking? Connect directly with our team."
        breadcrumb={[{ label: 'Contact Us' }]}
      >
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <a
            href="https://wa.me/917871207631?text=Hello%20NALMARA%20FASHION,%20I%20have%20an%20enquiry"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#FFF6D6] via-[#F3D480] to-[#DFB24D] hover:brightness-105 text-[#3D0231] border border-[#FFFDF8] font-bold text-xs sm:text-sm transition-all shadow-md"
          >
            <MessageSquare className="w-4 h-4 shrink-0" />
            <span>Chat on WhatsApp</span>
          </a>
          <a
            href="tel:+917871207631"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-[#FCE8A8] border border-[#E7C065]/65 font-semibold text-xs sm:text-sm transition-colors"
          >
            <Phone className="w-3.5 h-3.5 shrink-0" />
            <span>Call +91 78712 07631</span>
          </a>
        </div>
      </InnerPageBanner>

      <section className="py-7 sm:py-20 pb-24 lg:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8 sm:space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-1 sm:space-y-2">
              <span className="inline-flex items-center px-2.5 sm:px-3.5 py-0.5 sm:py-1 rounded-full bg-white border border-[#E2BF71] text-[9.5px] sm:text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#720156]">
                Customer Support
              </span>
              <h2 className="font-serif text-[22px] sm:text-4xl font-bold text-[#4A0D3F]">
                Happy to Help{' '}
                <span className="italic font-semibold text-[#5E0E4F]">You</span>
              </h2>
              <p className="font-serif italic text-xs sm:text-sm text-[#4A3243] leading-relaxed">
                Message us on WhatsApp to see live saree photos, check stock, or discuss custom stitching measurements.
              </p>
            </div>

            <div className="space-y-3.5">
              <div className="atelier-card-sheen bg-white p-5 rounded-[22px] border-[1.5px] border-[#E2BF71] shadow-[0_14px_34px_-8px_rgba(128,88,32,0.14)] flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border border-[#E7C065] text-[#FFF3CC] flex items-center justify-center flex-shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="space-y-2 flex-1">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#9A7228] font-bold">
                    Phone &amp; WhatsApp
                  </p>
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                      <div>
                        <span className="text-[10.5px] uppercase tracking-wider font-bold text-[#720156] block">
                          Boutique &amp; Orders
                        </span>
                        <a href="tel:+917871207631" className="font-bold text-[#4A0D3F] hover:text-[#720156] transition-colors">
                          +91 78712 07631
                        </a>
                      </div>
                      <a
                        href="https://wa.me/917871207631?text=Hello%20NALMARA%20FASHION,%20I%20would%20like%20to%20enquire%20about%20your%20collections."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs text-emerald-700 font-bold hover:underline"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm pt-1.5 border-t border-[#E2BF71]/40">
                      <div>
                        <span className="text-[10.5px] uppercase tracking-wider font-bold text-[#720156] block">
                          Custom Stitching
                        </span>
                        <a href="tel:+916383163609" className="font-bold text-[#4A0D3F] hover:text-[#720156] transition-colors">
                          +91 63831 63609
                        </a>
                      </div>
                      <a
                        href="https://wa.me/916383163609?text=Hello%20NALMARA%20FASHION,%20I%20have%20a%20custom%20stitching%20enquiry."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs text-emerald-700 font-bold hover:underline"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>WhatsApp Stitching</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="atelier-card-sheen bg-white p-5 rounded-[22px] border-[1.5px] border-[#E2BF71] shadow-[0_14px_34px_-8px_rgba(128,88,32,0.14)] flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border border-[#E7C065] text-[#FFF3CC] flex items-center justify-center flex-shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="space-y-1">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#9A7228] font-bold">
                    Email &amp; Social
                  </p>
                  <a
                    href="mailto:support@nalmarafashion.com"
                    className="text-sm font-bold text-[#4A0D3F] hover:text-[#720156] transition-colors block"
                  >
                    support@nalmarafashion.com
                  </a>
                  <a
                    href="https://www.instagram.com/nalmarafashion"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-xs text-[#720156] font-bold hover:underline"
                  >
                    Instagram: @nalmarafashion
                  </a>
                </div>
              </div>

              <div className="atelier-card-sheen bg-white p-5 rounded-[22px] border-[1.5px] border-[#E2BF71] shadow-[0_14px_34px_-8px_rgba(128,88,32,0.14)] flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border border-[#E7C065] text-[#FFF3CC] flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="space-y-1">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#9A7228] font-bold">
                    Boutique Location
                  </p>
                  <p className="text-sm text-[#4A0D3F] font-bold">NALMARA FASHION</p>
                  <p className="text-xs text-[#4A3243] leading-relaxed">
                    Q4R8+3FC, 3rd Mile, Near Bus Stop, Thoothukudi, 628008
                  </p>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Q4R8%2B3FC,+3rd+Mile,+Near+Bus+Stop,+Thoothukudi,+628008"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-xs text-[#720156] font-bold hover:underline pt-1"
                  >
                    Open in Google Maps →
                  </a>
                </div>
              </div>

              <div className="atelier-card-sheen bg-white p-5 rounded-[22px] border-[1.5px] border-[#E2BF71] shadow-[0_14px_34px_-8px_rgba(128,88,32,0.14)] flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border border-[#E7C065] text-[#FFF3CC] flex items-center justify-center flex-shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div className="space-y-1">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#9A7228] font-bold">
                    Store Hours
                  </p>
                  <p className="text-sm text-[#4A0D3F] font-bold">
                    Monday – Sunday: 9:30 AM – 10:00 PM IST
                  </p>
                  <p className="text-xs text-[#4A3243]">
                    Live WhatsApp Video Call Saree Selection Available Daily
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="atelier-card-sheen bg-white rounded-[24px] border-[1.5px] border-[#E2BF71] shadow-[0_18px_40px_-10px_rgba(128,88,32,0.16)] p-6 sm:p-10">
              <div className="space-y-1.5 pb-6 border-b border-[#E6C574]/45">
                <p className="text-xs font-bold text-[#9A7228] uppercase tracking-[0.18em]">
                  Send a Message
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#4A0D3F]">
                  Quick Enquiry Form
                </h3>
                <p className="text-sm text-[#4A3243]">
                  Share your details below and our Thoothukudi boutique team will get back to you promptly.
                </p>
              </div>

              {submitted ? (
                <div className="py-12 text-center space-y-4 animate-fade-in">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border border-[#E7C065] text-[#FFF3CC] flex items-center justify-center mx-auto shadow-md">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-serif text-xl font-bold text-[#4A0D3F]">
                      Message Sent Successfully!
                    </h4>
                    <p className="text-sm text-[#4A3243] max-w-md mx-auto leading-relaxed">
                      Thank you for contacting NALMARA FASHION. Our team will reach out to you shortly.
                    </p>
                  </div>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="royal-btn-shine inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border border-[#E7C065] text-white text-xs font-semibold cursor-pointer"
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
                      <label className="text-xs font-bold text-[#4A0D3F]">
                        Your Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Enter your name"
                        className="w-full text-sm px-4 py-3 rounded-xl border border-[#DFBE76]/80 bg-[#FFFDF8] text-[#2B1726] placeholder:text-[#8E7685] focus:outline-none focus:border-[#720156] focus:ring-2 focus:ring-[#DFBE76]/35"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-[#4A0D3F]">
                        Email Address <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="Enter your email address"
                        className="w-full text-sm px-4 py-3 rounded-xl border border-[#DFBE76]/80 bg-[#FFFDF8] text-[#2B1726] placeholder:text-[#8E7685] focus:outline-none focus:border-[#720156] focus:ring-2 focus:ring-[#DFBE76]/35"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-[#4A0D3F]">
                        Mobile / WhatsApp Number <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="Enter your number"
                        className="w-full text-sm px-4 py-3 rounded-xl border border-[#DFBE76]/80 bg-[#FFFDF8] text-[#2B1726] placeholder:text-[#8E7685] focus:outline-none focus:border-[#720156] focus:ring-2 focus:ring-[#DFBE76]/35"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-[#4A0D3F]">
                        What Are You Looking For? <span className="text-rose-500">*</span>
                      </label>
                      <select
                        value={formData.enquiryType}
                        onChange={(e) => setFormData({ ...formData, enquiryType: e.target.value })}
                        className="w-full text-sm px-4 py-3 rounded-xl border border-[#DFBE76]/80 bg-[#FFFDF8] text-[#2B1726] focus:outline-none focus:border-[#720156] focus:ring-2 focus:ring-[#DFBE76]/35"
                      >
                        <option value="Sarees Collection (Silk, Festive & Daily Wear)">
                          Sarees Collection (Silk, Festive &amp; Daily Wear)
                        </option>
                        <option value="Kids Wear & Girls Party Gowns">
                          Kids Wear &amp; Girls Party Gowns
                        </option>
                        <option value="Custom Blouse & Dress Stitching">
                          Custom Blouse &amp; Dress Stitching
                        </option>
                        <option value="Bridal & Aari Work Blouse Design">
                          Bridal &amp; Aari Work Blouse Design
                        </option>
                        <option value="Wedding & Function Bulk Orders">
                          Wedding &amp; Function Bulk Orders
                        </option>
                        <option value="Live WhatsApp Video Call Selection">
                          Live WhatsApp Video Call Selection
                        </option>
                        <option value="Order Tracking, Delivery & Exchange">
                          Order Tracking, Delivery &amp; Exchange
                        </option>
                        <option value="General Boutique Enquiry">
                          General Boutique Enquiry
                        </option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#4A0D3F]">
                      Your Message <span className="text-rose-500">*</span>
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us the saree colour, budget, or order question you need help with..."
                      className="w-full text-sm p-4 rounded-xl border border-[#DFBE76]/80 bg-[#FFFDF8] text-[#2B1726] placeholder:text-[#8E7685] focus:outline-none focus:border-[#720156] focus:ring-2 focus:ring-[#DFBE76]/35"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="royal-btn-shine w-full py-3.5 px-6 rounded-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border border-[#E7C065] hover:brightness-110 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-all shadow-[0_10px_24px_-6px_rgba(88,1,66,0.35)] disabled:opacity-60 cursor-pointer"
                  >
                    {loading ? (
                      <div className="w-4 h-4 border-2 border-[#FFF3CC]/30 border-t-[#FFF3CC] rounded-full animate-spin" />
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="w-4 h-4 text-[#F6D782]" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Careers Anchor Section */}
        <div
          id="careers"
          className="rounded-[24px] bg-gradient-to-r from-[#4A0238] via-[#66044E] to-[#3D0231] border-[1.5px] border-[#E7C065] p-7 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-[0_16px_38px_rgba(74,2,56,0.22)]"
        >
          <div className="space-y-1.5 text-center md:text-left">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#FCE8A8]">
              <Sparkles className="w-4 h-4" />
              <span>Atelier Careers</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold">
              Craft With Us in Thoothukudi
            </h3>
            <p className="text-xs sm:text-sm text-[#EFE1BD] max-w-xl">
              Passionate about Aari embroidery, master blouse cutting, or boutique saree styling? Explore open positions with our team.
            </p>
          </div>
          <Link
            href="/careers"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-to-r from-[#FFF6D6] via-[#F3D480] to-[#DFB24D] text-[#3D0231] border border-[#FFFDF8] text-xs sm:text-sm font-bold shrink-0 hover:brightness-105 transition-all"
          >
            <span>Explore Open Roles</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Google Map View — Thoothukudi Boutique Location */}
        <div id="boutique-map" className="space-y-6 pt-2">
          <div className="text-center space-y-1 sm:space-y-2 max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-0.5 sm:py-1 rounded-full bg-white border border-[#E2BF71] text-[9.5px] sm:text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#720156]">
              <MapPin className="w-3.5 h-3.5 text-[#C8942D]" />
              <span>Visit Our Boutique</span>
            </span>
            <h2 className="font-serif text-[22px] sm:text-4xl font-bold text-[#4A0D3F]">
              Find Us in{' '}
              <span className="italic font-semibold text-[#5E0E4F]">Thoothukudi</span>
            </h2>
            <p className="font-serif italic text-xs sm:text-sm text-[#4A3243]">
              Step in to feel our handpicked silk weaves or get personalized custom blouse &amp; gown measurements in person.
            </p>
          </div>

          <div className="rounded-[26px] bg-white border-[1.5px] border-[#E2BF71] shadow-[0_18px_42px_-10px_rgba(128,88,32,0.18)] overflow-hidden">
            {/* Top Imperial Plum Boutique Address Header */}
            <div
              className="px-5 sm:px-8 py-4 sm:py-5 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              style={{
                background:
                  'linear-gradient(135deg, #3D0231 0%, #5E044B 52%, #3D0231 100%)',
              }}
            >
              <div className="flex items-start sm:items-center gap-3.5">
                <div className="w-11 h-11 rounded-full bg-white/10 border border-[#E7C065]/75 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-[#FCE8A8]" />
                </div>
                <div>
                  <p className="font-serif text-base sm:text-lg font-bold text-white leading-tight">
                    NALMARA FASHION — <span className="text-[#F6D782] italic">Thoothukudi Boutique</span>
                  </p>
                  <p className="text-xs text-[#EFE1BD] mt-0.5">
                    Q4R8+3FC, 3rd Mile, Near Bus Stop, Thoothukudi, Tamil Nadu 628008 • Open Monday – Sunday, 9:30 AM – 10:00 PM
                  </p>
                </div>
              </div>

              <a
                href="https://www.google.com/maps/search/?api=1&query=NALMARA+FASHION+Q4R8%2B3FC+3rd+Mile+Near+Bus+Stop+Thoothukudi+628008"
                target="_blank"
                rel="noopener noreferrer"
                className="royal-btn-shine inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#FFF6D6] via-[#F3D480] to-[#DFB24D] text-[#3D0231] border border-[#FFFDF8] text-xs font-extrabold uppercase tracking-wider shrink-0 hover:brightness-105 transition-all shadow-md"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Get Directions</span>
              </a>
            </div>

            {/* Gleaming 24K Gold Hairline */}
            <div className="h-[2px] w-full bg-gradient-to-r from-[#B8801C] via-[#FFF0B5] to-[#B8801C]" />

            {/* Interactive Google Maps Embed */}
            <div className="relative w-full bg-[#FAF3E6]">
              <iframe
                title="NALMARA FASHION Thoothukudi Boutique Location"
                src="https://maps.google.com/maps?q=NALMARA%20FASHION%2C%20Q4R8%2B3FC%2C%203rd%20Mile%2C%20Near%20Bus%20Stop%2C%20Thoothukudi%2C%20Tamil%20Nadu%20628008&t=&z=16&ie=UTF8&iwloc=&output=embed"
                className="w-full h-[340px] sm:h-[420px] lg:h-[460px] border-0 block"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Bottom Champagne Quick-Info Bar */}
            <div className="bg-[#FAF3E6] border-t border-[#E2BF71]/70 px-5 sm:px-8 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 font-sans font-semibold text-[#5B2E48]">
                <span>Near 3rd Mile Bus Stop</span>
                <span className="w-1.5 h-1.5 rotate-45 bg-[#C8942D]" />
                <span>Walk-In Custom Measurements</span>
                <span className="w-1.5 h-1.5 rotate-45 bg-[#C8942D]" />
                <span>Open All 7 Days</span>
              </div>

              <a
                href="tel:+917871207631"
                className="inline-flex items-center gap-1.5 font-sans font-bold text-[#720156] hover:text-[#4A0D3F] transition-colors shrink-0"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Boutique: +91 78712 07631</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
