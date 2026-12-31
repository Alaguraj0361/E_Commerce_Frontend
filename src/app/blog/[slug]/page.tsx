import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Calendar, Clock, ArrowLeft, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { InnerPageBanner } from '@/components/layout/InnerPageBanner';
import { BLOG_ARTICLES, getBlogArticleBySlug } from '@/data/blogArticles';
import { BUSINESS_INFO, SITE_URL, createPageMetadata } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getBlogArticleBySlug(slug);

  if (!article) {
    return createPageMetadata({
      title: 'Royal Fashion Journal | Saree & Boutique Style Guides',
      description:
        'Read saree draping tips, silk care guides, and bridal blouse trends from NALMARA FASHION, Thoothukudi.',
      path: `/blog/${slug}`,
      noIndex: true,
    });
  }

  return createPageMetadata({
    title: `${article.title} | Royal Journal`,
    description: article.excerpt,
    path: `/blog/${article.slug}`,
    image: article.image,
    keywords: [
      article.category.toLowerCase(),
      'saree draping styles',
      'best saree shop in thoothukudi',
      'nalmara fashion blog',
    ],
  });
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getBlogArticleBySlug(slug) || BLOG_ARTICLES[0];
  const otherArticles = BLOG_ARTICLES.filter((a) => a.slug !== article.slug);

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.excerpt,
    image: article.image.startsWith('http') ? article.image : `${SITE_URL}${article.image}`,
    url: `${SITE_URL}/blog/${article.slug}`,
    author: {
      '@type': 'Organization',
      name: BUSINESS_INFO.name,
    },
    publisher: {
      '@type': 'Organization',
      name: BUSINESS_INFO.name,
    },
  };

  return (
    <div
      className="min-h-screen text-[#2B1726] overflow-x-clip"
      style={{
        background:
          'radial-gradient(ellipse 80% 70% at 50% 42%, #FFFDF8 0%, #FDF5E6 56%, #F6E6C9 100%)',
      }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <InnerPageBanner
        title={article.category}
        titleHighlight="Chronicle"
        badge="THE ROYAL JOURNAL • THOOTHUKUDI"
        image={article.image}
        subtitle={article.excerpt}
        breadcrumb={[
          { label: 'Journal', href: '/blog' },
          { label: article.category },
        ]}
      />

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 pb-24 lg:pb-32 space-y-10">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#720156] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Royal Journal</span>
          </Link>

          <div className="flex items-center gap-3 text-xs text-[#6B4A60] font-semibold">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#C8942D]" />
              {article.date}
            </span>
            <span className="text-[#DFBE76]">•</span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#C8942D]" />
              {article.readTime}
            </span>
          </div>
        </div>

        {/* Main Editorial Article Card */}
        <article className="atelier-card-sheen bg-white rounded-[24px] border-[1.5px] border-[#E2BF71] overflow-hidden shadow-[0_14px_34px_-8px_rgba(128,88,32,0.14)] p-4 sm:p-8 space-y-6">
          <div className="relative h-64 sm:h-96 w-full rounded-[18px] overflow-hidden border border-[#E6C57B]/75 bg-[#4A0D3F]">
            <Image
              src={article.image}
              alt={article.title}
              fill
              className="object-cover object-top"
            />
          </div>

          <div className="space-y-4 px-1 sm:px-2">
            <h1 className="font-serif text-2xl sm:text-4xl font-bold text-[#4A0D3F] leading-tight">
              {article.title}
            </h1>

            <div className="space-y-4 text-sm sm:text-base text-[#4A3243] leading-relaxed">
              {article.content.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="mt-6 rounded-2xl bg-[#FFFDF8] border border-[#E2BF71] p-5 sm:p-6 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#720156]">
                <Sparkles className="w-4 h-4 text-[#C8942D]" />
                <span>Atelier Styling &amp; Care Notes</span>
              </div>
              <ul className="space-y-2.5">
                {article.tips.map((tip) => (
                  <li key={tip} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#2B1726]">
                    <CheckCircle2 className="w-4 h-4 text-[#720156] shrink-0 mt-0.5" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#E6C574]/45">
              <Link
                href={article.relatedCategoryHref}
                className="royal-btn-shine inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border border-[#E7C065] text-white text-xs sm:text-sm font-semibold shadow-sm hover:brightness-110 transition-all"
              >
                <span>{article.relatedCategoryLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={`https://wa.me/${
                  article.relatedCategoryHref.startsWith('/stitching-services')
                    ? '916383163609'
                    : '917871207631'
                }?text=${encodeURIComponent(
                  article.relatedCategoryHref.startsWith('/stitching-services')
                    ? 'Hello NALMARA FASHION, I have a custom stitching or saree pre-pleating enquiry'
                    : 'Hello NALMARA FASHION, I would like saree styling guidance'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#FFF6D6] via-[#F3D480] to-[#DFB24D] text-[#3D0231] border border-[#E2BF71] text-xs font-bold"
              >
                Ask Stylist on WhatsApp
              </a>
            </div>
          </div>
        </article>

        {/* Related Stories */}
        <div className="space-y-5">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#4A0D3F]">
            More from{' '}
            <span className="italic font-semibold text-[#5E0E4F]">The Royal Journal</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {otherArticles.map((rel) => (
              <Link
                key={rel.slug}
                href={`/blog/${rel.slug}`}
                className="atelier-card-sheen bg-white rounded-[22px] border-[1.5px] border-[#E2BF71] hover:border-[#C8942D] p-5 flex items-center gap-4 shadow-[0_14px_34px_-8px_rgba(128,88,32,0.14)] group transition-all"
              >
                <div className="relative w-24 h-24 rounded-xl overflow-hidden shrink-0 border border-[#E2BF71]">
                  <Image src={rel.image} alt={rel.title} fill className="object-cover object-top" />
                </div>
                <div className="space-y-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#9A7228]">
                    {rel.category}
                  </span>
                  <h3 className="font-serif text-base font-bold text-[#4A0D3F] group-hover:text-[#720156] line-clamp-2">
                    {rel.title}
                  </h3>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#720156]">
                    Read Story <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
