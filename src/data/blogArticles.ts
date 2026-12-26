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
    title: 'How to Choose the Best Bridal & Soft Silk Saree Collections for Weddings',
    category: 'Saree Guide',
    readTime: '4 min read',
    date: 'September 28, 2026',
    excerpt:
      'Simple tips from our Thoothukudi store team on choosing rich zari borders, contrast pallus, and auspicious colours for Tamil Nadu weddings and functions.',
    image: '/images/banners/royal_handlooms_hero.png',
    content: [
      'A South Indian wedding saree is far more than an outfit — it is a memory woven in glowing zari threads and rich Mulberry silk. When selecting a saree for a muhurtham, reception, or family ceremony, start by checking the drape weight and the contrast between the body and pallu.',
      'Traditional Korvai borders pair luminous temple motifs with deep royal plum, Kumkum red, peacock teal, and mango yellow bodies. For long ceremonies, our soft silk and bridal weaves give you crisp pleat structure without feeling heavy.',
      'Always request custom fall-pico and an unstitched or tailored princess-cut blouse with pre-washed pure mulmul cotton lining so your saree sits cleanly across the shoulder and waist throughout the day.',
    ],
    tips: [
      'Check the pallu and border reverse side for clean zari interlocking and smooth thread finish.',
      'Match rich contrasting jewel-tone blouses with custom pot-neck or elbow-sleeve embroidery.',
      'Schedule a live WhatsApp daylight video call with our Thoothukudi stylists before finalizing wedding shades.',
    ],
    relatedCategoryHref: '/shop?category=sarees',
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
  {
    slug: 'best-boutique-tailoring-saree-pre-pleating-thoothukudi',
    title: 'Thoothukudi’s Complete Guide to Saree Collections, Bridal Blouses & Saree Pre-Pleating',
    category: 'Thoothukudi Boutique Guide',
    readTime: '4 min read',
    date: 'December 10, 2026',
    excerpt:
      'Discover why brides and families across Thoothukudi choose NALMARA FASHION at 3rd Mile for curated saree collections, Aari blouse tailoring, and 2-minute saree pre-pleating & box folding.',
    image: '/images/nalmara/hero_slide_4_silk_sarees.jpg',
    content: [
      'When shopping for weddings, engagements, or festive celebrations in Thoothukudi, finding a trusted boutique that pairs an authentic saree collection with master custom tailoring in one place saves time and guarantees a cohesive final look.',
      'At NALMARA FASHION (3rd Mile, Near Bus Stop, Thoothukudi), every pattu saree, soft silk, cotton weave, and designer saree in our saree collections is handpicked directly from heritage weaving clusters and paired with our in-house bespoke tailoring studio for bridal Aari work blouses, princess-cut blouses, chudithars, long tops, maxis, gowns, and kids pattu pavadai.',
      'Our Saree Pre-Pleating & Box Folding service lets brides and working women steam-set shoulder pallu pleats and waist pleats cleanly in advance, folded neatly into a travel-ready box so your silk saree drapes effortlessly in under two minutes.',
    ],
    tips: [
      'Book Saree Pre-Pleating and custom blouse stitching together before Muhurtham week for stress-free bridal dressing.',
      'Share your height (in inches with heels) and hip round so both waist and pallu pleats fall to exact floor length.',
      'Visit our 3rd Mile, Thoothukudi boutique or WhatsApp +91 78712 07631 for live saree video selection or +91 63831 63609 for stitching & pre-pleating.',
    ],
    relatedCategoryHref: '/stitching-services/saree-pre-pleating',
    relatedCategoryLabel: 'Book Saree Pre-Pleating',
  },
  {
    slug: 'best-girls-party-wear-gowns-kids-dresses-thoothukudi',
    title: 'Best Girls Party Wear Gowns, Birthday Frocks & Kids Pattu Pavadai in Thoothukudi',
    category: 'Girls Dresses & Gowns Guide',
    readTime: '4 min read',
    date: 'December 20, 2026',
    excerpt:
      'Looking for the best girls dress shop in Thoothukudi? Explore sparkle gowns, butterfly gowns, coat-model party frocks, and breathable cotton-lined kids pattu pavadai starting from ₹399 at NALMARA FASHION.',
    image: '/images/nalmara/hero_butterfly_gown.jpg',
    content: [
      'Finding a birthday gown, party wear frock, or festive pattu pavadai in Thoothukudi that looks grand in photographs while keeping your little princess comfortable for hours can be a challenge. Many mass-market frocks use stiff net that irritates children’s skin.',
      'At NALMARA FASHION (3rd Mile, Thoothukudi), every girls party wear gown, butterfly appliqué frock, sparkle gown, coat-model gown, and traditional South Indian pattu pavadai is crafted with ultra-soft breathable cotton inner lining, smooth concealed zippers, and generous twirl flare.',
      'Whether you need a ready-to-wear birthday dress starting from ₹399 or custom-stitched matching mother-daughter gowns and kids lehengas tailored to exact measurements, our Thoothukudi boutique delivers across Tamil Nadu and India with Cash on Delivery and UPI options.',
    ],
    tips: [
      'Always check for 100% soft mulmul or cotton lining inside party wear gowns and pattu pavadai for all-day comfort.',
      'Order custom growth tucks in kids pattu pavadai sattai so your child can wear it comfortably across multiple festivals.',
      'Explore ready-to-ship girls gowns online at www.nalmarafashion.com/shop?category=kids-wear or WhatsApp +91 78712 07631 for sizing help.',
    ],
    relatedCategoryHref: '/shop?category=kids-wear',
    relatedCategoryLabel: 'Shop Girls Gowns & Kids Wear',
  },
  {
    slug: 'best-ladies-tailor-blouse-stitching-boutique-thoothukudi',
    title: 'Best Ladies Tailor & Designer Boutique in Thoothukudi: Complete Stitching Guide',
    category: 'Thoothukudi Tailoring Guide',
    readTime: '4 min read',
    date: 'December 24, 2026',
    excerpt:
      'Everything you need to know about choosing the best ladies tailoring shop and designer boutique in Thoothukudi — bridal Aari work blouses, princess-cut fits, saree-to-gown conversion, and WhatsApp measurement support.',
    image: '/images/nalmara/hero_slide_3_aari_blouse.jpg',
    content: [
      'A beautifully woven silk saree or festive lehenga truly shines only when the blouse and silhouette fit effortlessly without shoulder slipping, armhole tightness, or puckering. That is why brides and working women across Thoothukudi, Tirunelveli, and Kovilpatti rely on specialist boutique tailoring.',
      'NALMARA FASHION’s in-house master tailors at 3rd Mile, Thoothukudi stitch every silhouette — from intricate hand Aari & zardozi bridal blouses, padded princess-cut blouses, and boat-neck designs to chudithars, flared long tops, maxis, party gowns, half sarees, and saree-converted Anarkalis.',
      'Can’t visit the boutique in person? Share your reference design photos and sample garment measurements via WhatsApp (+91 63831 63609) for guided remote tailoring with 2–5 day express turnaround and Pan-India shipping.',
    ],
    tips: [
      'Send a well-fitting sample blouse or share bust, waist, shoulder, and armhole measurements over WhatsApp for a zero-alteration fit.',
      'Pair silk saree purchases with matching fall-pico, kuchu tassels, and pre-pleating in one single order.',
      'Book bridal Aari work blouses 10–14 days ahead of Muhurtham week to allow fine hand embroidery finishing.',
    ],
    relatedCategoryHref: '/stitching-services',
    relatedCategoryLabel: 'Explore Stitching Services',
  },
];

export function getBlogArticleBySlug(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((a) => a.slug === slug);
}
