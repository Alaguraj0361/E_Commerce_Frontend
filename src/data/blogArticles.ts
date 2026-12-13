export interface BlogArticle {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  excerpt: string;
  image: string;
  content: string[];
  tips: string[];
  relatedCategoryHref: string;
  relatedCategoryLabel: string;
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'sacred-heritage-of-kanchipuram-pure-silk',
    title: 'How to Choose the Best Kanchipuram & Soft Silk Sarees for Weddings',
    category: 'Saree Guide',
    readTime: '4 min read',
    date: 'September 28, 2026',
    excerpt:
      'Simple tips from our Thoothukudi store team on choosing rich zari borders, contrast pallus, and auspicious colours for Tamil Nadu weddings and functions.',
    image: '/images/banners/royal_handlooms_hero.png',
    content: [
      'A South Indian wedding saree is far more than an outfit — it is a memory woven in glowing zari threads and rich Mulberry silk. When selecting a saree for a muhurtham, reception, or family ceremony, start by checking the drape weight and the contrast between the body and pallu.',
      'Traditional Korvai borders pair luminous temple motifs with deep royal plum, Kumkum red, peacock teal, and mango yellow bodies. For long ceremonies, our soft silk and semi-Kanchipuram weaves give you crisp pleat structure without feeling heavy.',
      'Always request custom fall-pico and an unstitched or tailored princess-cut blouse with pre-washed pure mulmul cotton lining so your saree sits cleanly across the shoulder and waist throughout the day.',
    ],
    tips: [
      'Check the pallu and border reverse side for clean zari interlocking and smooth thread finish.',
      'Match rich contrasting jewel-tone blouses with custom pot-neck or elbow-sleeve embroidery.',
      'Schedule a live WhatsApp daylight video call with our Thoothukudi stylists before finalizing wedding shades.',
    ],
    relatedCategoryHref: '/shop?category=saree',
    relatedCategoryLabel: 'Explore Saree Collection',
  },
  {
    slug: 'bridal-lehengas-royal-velvet-zardozi',
    title: 'Trending Festival Colours & Lightweight Sarees for Family Celebrations',
    category: 'Festival Trends',
    readTime: '3 min read',
    date: 'September 22, 2026',
    excerpt:
      'Discover why soft silk, semi-tissue, and breathable Chettinad cotton sarees are the most loved choices for comfortable all-day festival wear.',
    image: '/images/banners/traditional_elegance_hero.png',
    content: [
      'Festive gatherings in Tamil Nadu call for radiant jewel hues that transition effortlessly from morning poojas to evening family dinners. Wine plum, rani pink, champagne gold tissue, and emerald green continue to lead the season.',
      'Lightweight soft silks, kalidar lehengas, and flared maxi gowns are tailored to let you move freely while capturing delicate shimmer under warm festive lights.',
      'For daughters and younger sisters, pairing matching Pattu Pavadai Sattai or purple tulle birthday gowns with coordinated gold piping brings timeless charm to every family photograph.',
    ],
    tips: [
      'Choose breathable pure cotton lining for all festive blouses, kurtis, and kids pattu pavadai.',
      'Pair jewel-tone sarees with subtle gold tissue piping or silk dori tassels for an instant designer touch.',
      'Book festive tailoring at least 4–5 days ahead for custom Aari or princess-cut finishing.',
    ],
    relatedCategoryHref: '/stitching-services',
    relatedCategoryLabel: 'Explore Custom Stitching',
  },
  {
    slug: 'timeless-saree-draping-styles',
    title: '5 Easy Tips to Keep Your Silk & Zari Sarees Shining Like New',
    category: 'Saree Care',
    readTime: '3 min read',
    date: 'September 15, 2026',
    excerpt:
      'Learn how to fold, store in cotton cloth, and care for your silk and zari sarees at home so they stay bright for years.',
    image: '/images/banners/festive_splendor_hero.png',
    content: [
      'Proper post-wear care keeps handloom silk lustrous and protects delicate zari work from creasing or dulling over time. After wearing your saree, air it out in the shade for an hour before folding.',
      'Always store pure and soft silk sarees individually wrapped in clean white unbleached cotton or mulmul bags rather than plastic covers, which can trap moisture.',
      'Every four to six months, refold your sarees in the opposite crease direction so the zari along the fold line never weakens.',
    ],
    tips: [
      'Never spray perfume directly onto zari borders or pure silk pallus.',
      'Use dry cleaning for heavy bridal weaves and mild cool-water hand dip only when advised.',
      'Keep silica or dried neem pouches inside your cupboard corners away from direct silk contact.',
    ],
    relatedCategoryHref: '/shop',
    relatedCategoryLabel: 'Shop All Collections',
  },
];

export function getBlogArticleBySlug(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((a) => a.slug === slug);
}
