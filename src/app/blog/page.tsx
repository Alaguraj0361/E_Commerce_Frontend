import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { InnerPageBanner } from '@/components/layout/InnerPageBanner';
import { BLOG_ARTICLES } from '@/data/blogArticles';

export const metadata = {
  title: 'The Royal Journal | NALMARA FASHION • Handloom Heritage & Couture Chronicles',
  description:
    'Immerse yourself in articles on authentic Indian handlooms, bridal couture trends, pure silk care, and generational artisan stories.',
};

export default function BlogPage() {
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
        title="Saree Style &"
        titleHighlight="Care Guide"
        badge="THE ROYAL JOURNAL • THOOTHUKUDI"
        image="/images/nalmara/hd/hero_panoramic_master.jpg"
        subtitle="Helpful tips on choosing wedding silk sarees, festival fashion trends, and easy saree care from Nalmara Fashion, Thoothukudi."
        breadcrumb={[{ label: 'Journal' }]}
      />

      {/* 2. ARTICLES GRID */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-16 sm:py-20 pb-24 lg:pb-32">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-9">
          {BLOG_ARTICLES.map((article) => (
            <article
              key={article.slug}
              className="atelier-card-sheen relative bg-white rounded-[24px] border-[1.5px] border-[#E2BF71] hover:border-[#C8942D] overflow-hidden shadow-[0_14px_34px_-8px_rgba(128,88,32,0.14)] hover:shadow-[0_20px_42px_-8px_rgba(98,10,76,0.18)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group p-2.5"
            >
              {/* Image banner */}
              <Link
                href={`/blog/${article.slug}`}
                className="relative h-64 sm:h-72 w-full rounded-[18px] overflow-hidden bg-[#4A0D3F] border border-[#E6C57B]/75 block"
              >
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3D0231]/70 via-transparent to-transparent" />
                <span className="absolute top-3.5 left-3.5 px-3.5 py-1 rounded-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] text-[#FCE8A8] text-[10px] font-extrabold uppercase tracking-wider border border-[#E7C065]">
                  {article.category}
                </span>
              </Link>

              {/* Content */}
              <div className="p-5 sm:p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-3 text-[11px] text-[#7A556E] font-semibold">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#C8942D]" />
                      {article.date}
                    </span>
                    <span className="text-[#DFBE76]">•</span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#C8942D]" />
                      {article.readTime}
                    </span>
                  </div>

                  <Link href={`/blog/${article.slug}`} className="block">
                    <h3 className="font-serif text-xl font-bold text-[#4A0D3F] group-hover:text-[#720156] transition-colors leading-snug">
                      {article.title}
                    </h3>
                  </Link>

                  <p className="text-xs sm:text-sm text-[#4A3243] font-normal leading-relaxed line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E6C574]/45 flex items-center justify-between text-xs">
                  <Link
                    href={`/blog/${article.slug}`}
                    className="royal-btn-shine inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border border-[#E7C065] text-white font-bold uppercase tracking-wider text-[11px] shadow-sm hover:brightness-110 transition-all"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    href={article.relatedCategoryHref}
                    className="text-[11px] font-semibold text-[#720156] hover:underline"
                  >
                    Shop Look
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
