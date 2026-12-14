export interface StitchingLookbookSlide {
  id: string;
  name: string;
  subtitle: string;
  tag: string;
  description: string;
  image: string;
  specs: string[];
}

export interface ServiceCustomInfoField {
  key: string;
  label: string;
  placeholder: string;
  type?: 'text' | 'date' | 'select';
  options?: string[];
}

export interface ServiceMeasurementField {
  key: string;
  label: string;
  placeholder: string;
  hint: string;
}

export type StitchingGroupId =
  | 'blouse-varieties'
  | 'traditional-party-wear'
  | 'childrens-wear';

export interface StitchingMenuGroup {
  badgeNum: string;
  groupId: StitchingGroupId;
  title: string;
  subtitle: string;
  defaultHref: string;
  items: {
    label: string;
    slug: string;
    href: string;
  }[];
}

export interface StitchingServiceConfig {
  slug: string;
  groupId: StitchingGroupId;
  groupTitle: string;
  name: string;
  shortName: string;
  titleLine1: string;
  titleLine2: string;
  shortTag: string;
  turnaround: string;
  description: string;
  image: string;
  highlights: string[];
  popularStyles: string[];
  lookbookSlides: StitchingLookbookSlide[];
  step1Label: string;
  step1Options: string[];
  step2Label: string;
  step2Options: string[];
  step3Label: string;
  step3Options: string[];
  step4SectionTitle: string;
  step4ChoiceLabel: string;
  step4Choices: string[];
  customInfoFields: ServiceCustomInfoField[];
  step5Label: string;
  addons: string[];
  measurementTitle: string;
  measurementSubtitle: string;
  measurementFields: ServiceMeasurementField[];
}

export const STITCHING_MENU_GROUPS: StitchingMenuGroup[] = [
  {
    badgeNum: '01',
    groupId: 'blouse-varieties',
    title: 'Blouse Varieties',
    subtitle: 'FOR EVERY STYLE',
    defaultHref: '/stitching-services/normal-blouse',
    items: [
      { label: 'Normal Blouse', slug: 'normal-blouse', href: '/stitching-services/normal-blouse' },
      { label: 'Trending Blouse', slug: 'trending-blouse', href: '/stitching-services/trending-blouse' },
      { label: 'Bridal Blouse', slug: 'bridal-blouse', href: '/stitching-services/bridal-blouse' },
      {
        label: 'Embroidery & Aari Work Blouse',
        slug: 'embroidery-aari-work-blouse',
        href: '/stitching-services/embroidery-aari-work-blouse',
      },
    ],
  },
  {
    badgeNum: '02',
    groupId: 'traditional-party-wear',
    title: 'Traditional & Party Wear',
    subtitle: 'DRESS YOUR DREAMS',
    defaultHref: '/stitching-services/long-top',
    items: [
      { label: 'Long Top', slug: 'long-top', href: '/stitching-services/long-top' },
      { label: 'Chudithar', slug: 'chudithar', href: '/stitching-services/chudithar' },
      { label: 'Maxi', slug: 'maxi', href: '/stitching-services/maxi' },
      { label: 'Gown', slug: 'gown', href: '/stitching-services/gown' },
      { label: 'Lehenga', slug: 'lehenga', href: '/stitching-services/lehenga' },
      { label: 'Western Dress', slug: 'western-dress', href: '/stitching-services/western-dress' },
      {
        label: 'Saree Converted Long Top & Chudithar',
        slug: 'saree-converted-long-top-chudithar',
        href: '/stitching-services/saree-converted-long-top-chudithar',
      },
      {
        label: 'Saree Pre-Pleating & Box Folding',
        slug: 'saree-pre-pleating',
        href: '/stitching-services/saree-pre-pleating',
      },
    ],
  },
  {
    badgeNum: '03',
    groupId: 'childrens-wear',
    title: "Children's Wear",
    subtitle: 'LITTLE DREAMS, BIG STYLE',
    defaultHref: '/stitching-services/kids-gown',
    items: [
      { label: 'Kids Gown', slug: 'kids-gown', href: '/stitching-services/kids-gown' },
      { label: 'Pattu Pavadai', slug: 'pattu-pavadai', href: '/stitching-services/pattu-pavadai' },
      { label: 'Kids Lehenga', slug: 'kids-lehenga', href: '/stitching-services/kids-lehenga' },
      {
        label: 'Kids Western Dress',
        slug: 'kids-western-dress',
        href: '/stitching-services/kids-western-dress',
      },
    ],
  },
];

const BLOUSE_MEASUREMENT_FIELDS: ServiceMeasurementField[] = [
  { key: 'bustRound', label: 'Bust Round (in)', placeholder: 'e.g. 36', hint: 'Around fullest bust' },
  { key: 'waistRound', label: 'Waist Round (in)', placeholder: 'e.g. 30', hint: 'Under-bust / rib waist' },
  { key: 'shoulder', label: 'Shoulder Width (in)', placeholder: 'e.g. 14.5', hint: 'Across upper back' },
  { key: 'blouseLength', label: 'Blouse Length (in)', placeholder: 'e.g. 14.5', hint: 'Shoulder to bottom edge' },
  { key: 'armhole', label: 'Armhole Round (in)', placeholder: 'e.g. 16', hint: 'Looped under arm' },
  { key: 'sleeveLength', label: 'Sleeve Length (in)', placeholder: 'e.g. 9.5', hint: 'Shoulder edge to cuff' },
  { key: 'sleeveRound', label: 'Sleeve Cuff Round (in)', placeholder: 'e.g. 11', hint: 'Around lower arm' },
  { key: 'frontNeckDepth', label: 'Front Neck Depth (in)', placeholder: 'e.g. 6.5', hint: 'Shoulder to front dip' },
  { key: 'backNeckDepth', label: 'Back Neck Depth (in)', placeholder: 'e.g. 9.5', hint: 'Shoulder to back dip' },
  { key: 'apexLength', label: 'Shoulder to Apex (in)', placeholder: 'e.g. 10', hint: 'For exact dart placement' },
];

const WOMEN_ETHNIC_MEASUREMENT_FIELDS: ServiceMeasurementField[] = [
  { key: 'bustRound', label: 'Chest / Bust Round (in)', placeholder: 'e.g. 38', hint: 'Fullest chest round' },
  { key: 'waistRound', label: 'Waist Round (in)', placeholder: 'e.g. 32', hint: 'Natural waistline' },
  { key: 'hipRound', label: 'Hip Round (in)', placeholder: 'e.g. 40', hint: 'Around fullest hip' },
  { key: 'shoulder', label: 'Shoulder Width (in)', placeholder: 'e.g. 14.5', hint: 'Shoulder bone to bone' },
  { key: 'dressLength', label: 'Full Garment Length (in)', placeholder: 'e.g. 52', hint: 'Shoulder to hem / ankle' },
  { key: 'sleeveLength', label: 'Sleeve Length & Cuff (in)', placeholder: 'e.g. 16 / 10', hint: 'Preferred sleeve drop' },
  { key: 'bottomLength', label: 'Bottom / Skirt Length (in)', placeholder: 'e.g. 40', hint: 'Waist to floor / ankle' },
  { key: 'neckDepth', label: 'Front / Back Neck Depth (in)', placeholder: 'e.g. 6.5 / 4', hint: 'Neck dip preference' },
];

const KIDS_MEASUREMENT_FIELDS: ServiceMeasurementField[] = [
  { key: 'childAge', label: "Child's Age & Height", placeholder: 'e.g. 6 yrs / 44 in', hint: 'Helps verify proportion' },
  { key: 'chestRound', label: 'Chest Round (in)', placeholder: 'e.g. 24', hint: 'Comfortably around chest' },
  { key: 'waistRound', label: 'Waist Round (in)', placeholder: 'e.g. 22', hint: 'Natural waist with 1 in ease' },
  { key: 'shoulder', label: 'Shoulder Width (in)', placeholder: 'e.g. 10.5', hint: 'Across little shoulders' },
  { key: 'yokeLength', label: 'Top / Blouse Length (in)', placeholder: 'e.g. 11', hint: 'Shoulder to waist line' },
  { key: 'skirtLength', label: 'Dress / Skirt Length (in)', placeholder: 'e.g. 27', hint: 'Shoulder or waist to hem' },
  { key: 'armhole', label: 'Armhole Round (in)', placeholder: 'e.g. 11.5', hint: 'Easy sleeve comfort' },
  { key: 'sleeveLength', label: 'Sleeve Length (in)', placeholder: 'e.g. 5', hint: 'Cap, puff, or elbow' },
];

export const STITCHING_SERVICES_CONFIG: StitchingServiceConfig[] = [
  // =====================================================================
  // GROUP 01: BLOUSE VARIETIES (4 SUB-PAGES)
  // =====================================================================
  {
    slug: 'normal-blouse',
    groupId: 'blouse-varieties',
    groupTitle: '01 • Blouse Varieties',
    name: 'Normal Blouse Stitching',
    shortName: 'Normal Blouse',
    titleLine1: 'NORMAL SAREE',
    titleLine2: 'BLOUSE STITCHING',
    shortTag: 'DAILY & CLASSIC SAREE BLOUSE FIT',
    turnaround: '2–3 Business Days',
    description:
      'Clean, everyday and festive classic saree blouses tailored with pre-washed 100% pure mulmul cotton lining, crisp darts, anti-slip shoulder shaping, and saree-border piping.',
    image: '/images/nalmara/stitching_card_blouse.jpg',
    highlights: ['Pre-Washed Mulmul Lining', 'Cross & Straight Cut', '2-Inch Inner Margin'],
    popularStyles: ['Cross Cut', 'Straight Cut', 'Round Neck', 'U-Neck Back', 'Elbow Sleeve'],
    lookbookSlides: [
      {
        id: 'nb-1',
        name: 'Classic Cross-Cut Silk Blouse',
        subtitle: 'Tailored 4-Dart Everyday Precision',
        tag: 'BESTSELLER',
        description:
          'Traditional South Indian cross-cut blouse stitched with soft cotton lining and balanced darts for effortless daily and festive wear.',
        image: '/images/nalmara/stitching_card_blouse.jpg',
        specs: ['Cross-Cut Stretch', 'Pure Cotton Lining', '2-Inch Seam Margin'],
      },
      {
        id: 'nb-2',
        name: 'Contrast Border Piping Blouse',
        subtitle: 'Clean Neck & Sleeve Zari Edge',
        tag: 'CLASSIC FINISH',
        description:
          'Finished with neatly folded contrast saree-border piping along the neckline and sleeves for a crisp polished look.',
        image: '/images/nalmara/hd/cat_blouses_hd.jpg',
        specs: ['Contrast Piping', 'Concealed Seams', 'Matching Hooks & Eye'],
      },
      {
        id: 'nb-3',
        name: 'Elbow-Length Temple Border Blouse',
        subtitle: 'Elegant Zari Border Placement',
        tag: 'HERITAGE FIT',
        description:
          'Designed to showcase your saree’s woven zari border cleanly on elbow-length sleeves without pulling at the armhole.',
        image: '/images/nalmara/hd/prod_blouse_piece_hd.jpg',
        specs: ['Elbow Sleeve Fit', 'Mitered Zari Border', 'Anti-Slip Shoulders'],
      },
    ],
    step1Label: '1. Cut & Pattern Type',
    step1Options: ['Cross Cut', 'Straight Cut', 'Katori Cut', 'Princess Cut'],
    step2Label: '2. Back & Front Neckline',
    step2Options: ['Round / U Back', 'Deep Square Neck', 'Pan / Leaf Neck', 'High Round Collar'],
    step3Label: '3. Sleeve Length',
    step3Options: ['Short Sleeve (5–6 in)', 'Mid Sleeve (8 in)', 'Elbow Sleeve (10–11 in)', 'Sleeveless'],
    step4SectionTitle: '4. Lining, Hook & Saree Finishing',
    step4ChoiceLabel: 'Lining & Closure',
    step4Choices: ['Front Hook + Pure Cotton Lining', 'Back Hook + Pure Cotton Lining', 'Side Zip + Mulmul'],
    customInfoFields: [
      { key: 'fabricSource', label: 'Blouse Fabric', placeholder: 'e.g. With Saree Blouse Bit', type: 'select', options: ['Saree Attached Bit', 'Matched Silk Bit from Store', 'Customer Fabric'] },
      { key: 'pipingColor', label: 'Piping Preference', placeholder: 'e.g. Gold Zari / Contrast', type: 'text' },
      { key: 'occasionDate', label: 'Needed By Date', placeholder: 'Select date', type: 'date' },
    ],
    step5Label: '5. Normal Blouse Add-ons',
    addons: [
      'Pure Pre-Washed Mulmul Cotton Lining',
      'Handmade Saree-Matched Silk Dori Tassels',
      'Built-in Comfort Padding Cups',
      'Matching Saree Fall & Pico Finishing',
    ],
    measurementTitle: '6. Normal Blouse Measurements (Inches)',
    measurementSubtitle: 'Enter measurements in inches or share a sample blouse photo on WhatsApp.',
    measurementFields: BLOUSE_MEASUREMENT_FIELDS,
  },

  {
    slug: 'trending-blouse',
    groupId: 'blouse-varieties',
    groupTitle: '01 • Blouse Varieties',
    name: 'Trending Blouse Stitching',
    shortName: 'Trending Blouse',
    titleLine1: 'TRENDING DESIGNER',
    titleLine2: 'BLOUSE ATELIER',
    shortTag: 'BOAT NECK, PUFF SLEEVE & PRINCESS CUT',
    turnaround: '3–4 Business Days',
    description:
      'Modern boutique blouse silhouettes featuring deep sweetheart & keyhole backs, pleated puff sleeves, bow tie-ups, and sculpted padded princess cuts.',
    image: '/images/nalmara/hd/cat_blouses_hd.jpg',
    highlights: ['Sculpted Princess Cut', 'Designer Puff Sleeves', 'Keyhole & Cutout Backs'],
    popularStyles: ['Boat Neck', 'Puff Sleeve', 'Princess Cut', 'Sweetheart Neck', 'Dori Back'],
    lookbookSlides: [
      {
        id: 'tb-1',
        name: 'Sculpted Padded Princess Blouse',
        subtitle: 'Zero-Wrinkle Couture Contour',
        tag: 'TRENDING NOW',
        description:
          'Tailored princess-seam bodice with optional light shaping pads and anti-drop shoulder engineering for crisp modern sarees.',
        image: '/images/nalmara/hd/cat_blouses_hd.jpg',
        specs: ['Princess Contour', 'Anti-Drop Shoulders', 'Side Concealed Zip'],
      },
      {
        id: 'tb-2',
        name: 'Flounced Puff & Frill Sleeve Blouse',
        subtitle: 'Instagram-Loved Statement Sleeves',
        tag: 'DESIGNER PICK',
        description:
          'Structured gathered puff sleeves and subtle ruffle edging tailored cleanly to balance bridal silk and organza saree collections.',
        image: '/images/nalmara/hd/prod_blouse_piece_hd.jpg',
        specs: ['Structured Puff Pleats', 'Saree Border Cuff', 'Soft Cotton Lining'],
      },
      {
        id: 'tb-3',
        name: 'Boat-Neck Keyhole Bow Blouse',
        subtitle: 'Chic Back Window & Silk Bow',
        tag: 'PARTY READY',
        description:
          'Sleek front boat neckline paired with a statement teardrop cutout and structured silk bow back.',
        image: '/images/nalmara/hd/stitching_blouse_hd.jpg',
        specs: ['Boat Collar Trim', 'Keyhole Back Window', 'Custom Bow Tie'],
      },
    ],
    step1Label: '1. Trending Silhouette',
    step1Options: ['Princess Cut (Padded)', 'Princess Cut (Non-Padded)', 'Sabyasachi Deep V', 'High-Neck Collar'],
    step2Label: '2. Signature Back Design',
    step2Options: ['Pot / Keyhole Cutout', 'Criss-Cross Dori Lace', 'Boat Neck with Drop Back', 'Tied Silk Bow Back'],
    step3Label: '3. Designer Sleeve Style',
    step3Options: ['Gathered Puff Sleeve', 'Ruffle / Bell Sleeve', 'Elbow Border Sleeve', '3/4th Fitted Sleeve'],
    step4SectionTitle: '4. Closure & Styling Details',
    step4ChoiceLabel: 'Closure Preference',
    step4Choices: ['Side Concealed Zip', 'Back Invisible Hooks', 'Front Pearl Potli Hooks'],
    customInfoFields: [
      { key: 'paddingOpt', label: 'Padding', placeholder: 'Select option', type: 'select', options: ['Soft Molded Cups', 'No Padding', 'Removable Cups'] },
      { key: 'referenceStyle', label: 'Reference Style', placeholder: 'e.g. Boat neck with bow', type: 'text' },
      { key: 'occasionDate', label: 'Event Date', placeholder: 'Select date', type: 'date' },
    ],
    step5Label: '5. Trending Blouse Add-ons',
    addons: [
      'Hand-Rolled Silk Tassels & Pearl Latkans',
      'Organza / Scallop Sleeve Edge Detailing',
      'Potli Buttons on Front or Back Placket',
      'Contrast Gold Tissue Piping & Loops',
    ],
    measurementTitle: '6. Trending Blouse Measurements (Inches)',
    measurementSubtitle: 'Share inches below or upload your design wish via WhatsApp.',
    measurementFields: BLOUSE_MEASUREMENT_FIELDS,
  },

  {
    slug: 'bridal-blouse',
    groupId: 'blouse-varieties',
    groupTitle: '01 • Blouse Varieties',
    name: 'Bridal Blouse Stitching',
    shortName: 'Bridal Blouse',
    titleLine1: 'ROYAL BRIDAL',
    titleLine2: 'BLOUSE ATELIER',
    shortTag: 'MUHURTHAM & RECEPTION BRIDAL FITTING',
    turnaround: '4–6 Business Days',
    description:
      'Heirloom muhurtham and reception blouses finished with couture boning, pearl & kasavu borders, temple back cutwork, and custom trial-ready allowances.',
    image: '/images/nalmara/hd/stitching_blouse_hd.jpg',
    highlights: ['Muhurtham Fit Precision', 'Temple Cutwork Backs', 'Handcrafted Bridal Tassels'],
    popularStyles: ['Muhurtham Princess Cut', 'Temple Arch Back', 'Velvet Reception', 'Heavy Maggam Fit'],
    lookbookSlides: [
      {
        id: 'bb-1',
        name: 'Muhurtham Temple-Arch Bridal Blouse',
        subtitle: 'Custom Scalloped Bridal Back',
        tag: 'BRIDAL SIGNATURE',
        description:
          'Tailored specifically for bridal muhurtham sarees with reinforced seams, double cotton lining, and ornate temple back shaping.',
        image: '/images/nalmara/hd/stitching_blouse_hd.jpg',
        specs: ['Double Mulmul Lining', 'Heavy Bridal Tassels', 'Trial Margin Ready'],
      },
      {
        id: 'bb-2',
        name: 'Royal Reception Sequined Blouse',
        subtitle: 'Sculpted Padded Couture Fit',
        tag: 'RECEPTION SPECIAL',
        description:
          'Structured sweetheart or plunge reception blouse with soft built-in cups and concealed side zipper for photography perfection.',
        image: '/images/nalmara/hd/cat_blouses_hd.jpg',
        specs: ['Built-In Molded Cups', 'Concealed Zipper', 'Zero Crease Finish'],
      },
    ],
    step1Label: '1. Bridal Ceremony',
    step1Options: ['Muhurtham Silk Blouse', 'Engagement / Nischayathartham', 'Reception Couture Blouse', 'Sangeet / Haldi Designer'],
    step2Label: '2. Bridal Back & Neck Frame',
    step2Options: ['Temple Arch Bridal Back', 'Deep Pot with Hanging Latkans', 'Illusion Net Bridal Back', 'Broad Sweetheart Neck'],
    step3Label: '3. Sleeve Architecture',
    step3Options: ['Bridal Elbow Sleeve', 'Short Cap Sleeve', 'Sheer Net 3/4th Sleeve', 'Ruffle Border Sleeve'],
    step4SectionTitle: '4. Bridal Finishing & Lining',
    step4ChoiceLabel: 'Structure & Lining',
    step4Choices: ['Padded Princess + Double Cotton', 'Unpadded Princess + Double Cotton', 'Padded + Side Zip'],
    customInfoFields: [
      { key: 'bridalShade', label: 'Saree Color / Tone', placeholder: 'e.g. Kumkum Red / Gold Zari', type: 'text' },
      { key: 'marginPref', label: 'Seam Margin', placeholder: 'Select margin', type: 'select', options: ['2.5 in Bridal Allowance', '2 in Standard Margin'] },
      { key: 'weddingDate', label: 'Wedding Date', placeholder: 'Select date', type: 'date' },
    ],
    step5Label: '5. Bridal Couture Add-ons',
    addons: [
      'Handcrafted Silk & Kasu Coin Bridal Latkans',
      'Beaded & Gold Scallop Neckline Border',
      'Premium Double-Layered Mulmul Cotton Lining',
      'Saree Fall, Heavy Zari Pico & Bridal Tassels',
    ],
    measurementTitle: '6. Bridal Blouse Measurements (Inches)',
    measurementSubtitle: 'Our master cutters reserve 2.5" bridal alteration allowance inside every seam.',
    measurementFields: BLOUSE_MEASUREMENT_FIELDS,
  },

  {
    slug: 'embroidery-aari-work-blouse',
    groupId: 'blouse-varieties',
    groupTitle: '01 • Blouse Varieties',
    name: 'Embroidery & Aari Work Blouse',
    shortName: 'Aari Work Blouse',
    titleLine1: 'EMBROIDERY &',
    titleLine2: 'AARI WORK STUDIO',
    shortTag: 'HAND AARI, ZARDOZI & CUTWORK BLOUSES',
    turnaround: '6–10 Business Days',
    description:
      'Authentic hand-executed Aari, Zardozi, thread-painting, and antique stone embroidery worked carefully on raw silk before precision stitching.',
    image: '/images/nalmara/hd/prod_blouse_piece_hd.jpg',
    highlights: ['Hand Aari & Zardozi', 'Custom Peacock & Lotus Motifs', 'Worked Before Cutting'],
    popularStyles: ['Bridal Heavy Aari', 'Peacock & Mango Motif', 'Simple Sleeve Butta', 'Kundan & Pearl Cutwork'],
    lookbookSlides: [
      {
        id: 'aa-1',
        name: 'Royal Zardozi & Pearl Aari Blouse',
        subtitle: 'Intricate Hand-Knotted Silk Threadwork',
        tag: 'MASTER ARTISAN',
        description:
          'Richly embroidered bridal silk featuring French knots, antique gold kasab, sugar beads, and pearl border highlights.',
        image: '/images/nalmara/hd/prod_blouse_piece_hd.jpg',
        specs: ['Hand Frame Aari', 'Pure Raw Silk Base', 'Anti-Snag Back Seal'],
      },
      {
        id: 'aa-2',
        name: 'Pastel Thread-Work & Cutwork Blouse',
        subtitle: 'Subtle Festive & Bridesmaid Motif',
        tag: 'BESPOKE MOTIF',
        description:
          'Delicate floral vine embroidery along the neck and sleeves with precision scallop cutwork edges.',
        image: '/images/nalmara/hd/stitching_blouse_hd.jpg',
        specs: ['Custom Motif Spacing', 'Scallop Edge Cutwork', 'Soft Mulmul Lining'],
      },
    ],
    step1Label: '1. Embroidery Density Level',
    step1Options: ['Simple Border & Sleeve Buttas', 'Medium Bridal Motif Work', 'Heavy All-Over Bridal Aari', 'Mirror & Thread Cutwork'],
    step2Label: '2. Signature Motif Theme',
    step2Options: ['Lakshmi / Temple Architecture', '3D Peacock & Lotus Vines', 'Floral Scallop & Pearl Lines', 'Name / Initial Customized Work'],
    step3Label: '3. Stitch Silhouette',
    step3Options: ['Princess Cut with Elbow Sleeves', 'Deep Pot Back + Padded Front', 'Boat Neck + Long Sleeves', 'Sweetheart + Classic Sleeve'],
    step4SectionTitle: '4. Silk Base & Embroidery Palette',
    step4ChoiceLabel: 'Embroidery Thread Shade',
    step4Choices: ['Antique Gold Zardozi + Saree Tone', 'Pearl & Silver Mirror Finish', 'Multicolor Meenakari Thread'],
    customInfoFields: [
      { key: 'customMotifText', label: 'Couple Name / Special Motif', placeholder: 'Optional initials or motif request', type: 'text' },
      { key: 'workCoverage', label: 'Work Placement', placeholder: 'Select area', type: 'select', options: ['Front + Back + Full Sleeves', 'Back + Sleeve Borders Only'] },
      { key: 'functionDate', label: 'Ceremony Date', placeholder: 'Select date', type: 'date' },
    ],
    step5Label: '5. Aari Finishing Add-ons',
    addons: [
      'Aari-Work Matched Silk Bridal Hangings',
      'Anti-Itch Soft Fusible Backing Over Embroidery',
      '3D Zardozi Tassels & Jhumka Sleeve Accents',
      'Express Priority Artisan Completion',
    ],
    measurementTitle: '6. Aari & Embroidery Blouse Measurements (Inches)',
    measurementSubtitle: 'We trace embroidery motifs directly to your exact neck depth so zero work is trimmed.',
    measurementFields: BLOUSE_MEASUREMENT_FIELDS,
  },

  // =====================================================================
  // GROUP 02: TRADITIONAL & PARTY WEAR (7 SUB-PAGES)
  // =====================================================================
  {
    slug: 'long-top',
    groupId: 'traditional-party-wear',
    groupTitle: '02 • Traditional & Party Wear',
    name: 'Long Top Stitching',
    shortName: 'Long Top',
    titleLine1: 'DESIGNER LONG',
    titleLine2: 'TOP & ANARKALI',
    shortTag: 'FLARED SILK, RAYON & COTTON LONG TOPS',
    turnaround: '3–4 Business Days',
    description:
      'Graceful ankle and calf-length long tops featuring A-line flare, kalidar gathers, mandarin or sweetheart necklines, and pure breathable cotton inner lining.',
    image: '/images/nalmara/hd/cat_kurti_sets_hd.jpg',
    highlights: ['Flared A-Line Silhouette', 'Full Pure Cotton Lining', 'Concealed Pocket Option'],
    popularStyles: ['Umbrella Long Top', 'Pleated Waist Long Top', 'Mandarin Collar', 'Puff Sleeve Long Top'],
    lookbookSlides: [
      {
        id: 'lt-1',
        name: 'Pleated Silk & Georgette Long Top',
        subtitle: 'Effortless Flow & Full Breathable Lining',
        tag: 'BOUTIQUE FAVORITE',
        description:
          'Tailored with crisp waist box-pleats or umbrella flare, matched lace borders, and pure cotton lining for all-day comfort.',
        image: '/images/nalmara/hd/cat_kurti_sets_hd.jpg',
        specs: ['Full Cotton Lining', 'Hidden Side Pocket', 'Custom Length Fit'],
      },
      {
        id: 'lt-2',
        name: 'Festive Yoke-Embroidered Long Top',
        subtitle: 'Potli Placket & Zari Sleeve Trim',
        tag: 'FESTIVE WEAR',
        description:
          'Features a structured yoke finished with handcrafted potli buttons and 3/4th sleeves tailored to your arm contour.',
        image: '/images/nalmara/hd/prod_kurti_set_hd.jpg',
        specs: ['Potli Button Yoke', 'Pre-Shrunk Lining', 'Clean Overlock Seams'],
      },
    ],
    step1Label: '1. Long Top Flare & Cut',
    step1Options: ['Full Umbrella / Circular Flare', 'A-Line Pleated Waist', 'Gathered Empire Cut', 'Straight Side-Slit Top'],
    step2Label: '2. Neck & Yoke Design',
    step2Options: ['Sweetheart / V-Neck', 'Potli Button Notch Neck', 'Mandarin Collar Placket', 'Boat / Square Neck'],
    step3Label: '3. Sleeve Preference',
    step3Options: ['3/4th Tailored Sleeve', 'Puff Elbow Sleeve', 'Full Bell / Chudi Sleeve', 'Sleeveless with Jacket'],
    step4SectionTitle: '4. Length & Inner Lining',
    step4ChoiceLabel: 'Lining & Utility',
    step4Choices: ['Full Pure Cotton Lining', 'Half Yoke Cotton Lining', 'Cotton Lining + Concealed Zip'],
    customInfoFields: [
      { key: 'lengthTarget', label: 'Target Length', placeholder: 'Select length', type: 'select', options: ['Ankle Length (52–55 in)', 'Mid-Calf (46–48 in)', 'Knee Length (40 in)'] },
      { key: 'pocketNeed', label: 'Pocket Option', placeholder: 'Select option', type: 'select', options: ['1 Deep Phone Pocket', 'Both Sides Pockets', 'No Pockets'] },
      { key: 'occasionDate', label: 'Required Date', placeholder: 'Select date', type: 'date' },
    ],
    step5Label: '5. Long Top Finishing Add-ons',
    addons: [
      'Deep Concealed Smartphone Pocket',
      'Handmade Fabric Potli Buttons on Neckline',
      'Feeding Zip Concealment Option',
      'Contrast Lace or Zari Hem Piping',
    ],
    measurementTitle: '6. Long Top Measurements (Inches)',
    measurementSubtitle: 'Provide shoulder, bust, waist, and desired length for a graceful drape.',
    measurementFields: WOMEN_ETHNIC_MEASUREMENT_FIELDS,
  },

  {
    slug: 'chudithar',
    groupId: 'traditional-party-wear',
    groupTitle: '02 • Traditional & Party Wear',
    name: 'Chudithar Stitching',
    shortName: 'Chudithar',
    titleLine1: 'CUSTOM CHUDITHAR',
    titleLine2: '& SALWAR ATELIER',
    shortTag: 'CHURIDAR, PALAZZO & PANT SUIT TAILORING',
    turnaround: '3–4 Business Days',
    description:
      'Custom-fitted churidar, straight pant, palazzo, and Patiala salwar sets stitched from your unstitched suit materials with spotless piping and pocket detailing.',
    image: '/images/nalmara/hd/prod_kurti_set_hd.jpg',
    highlights: ['Top + Bottom + Dupatta Finish', 'Pencil Pant / Patiala Options', 'Pure Mulmul Lining'],
    popularStyles: ['Churidar Set', 'Cigarette Pant Set', 'Patiala Salwar', 'Palazzo Suit'],
    lookbookSlides: [
      {
        id: 'ch-1',
        name: 'Straight-Cut Kurti & Pencil Pant',
        subtitle: 'Crisp Tailored Comfort for Work & Festivities',
        tag: 'EVERYDAY CLASSIC',
        description:
          'Fitted straight kurta paired with structured cigarette pants featuring elastic-back comfort and deep concealed side pockets.',
        image: '/images/nalmara/hd/prod_kurti_set_hd.jpg',
        specs: ['Straight Cut Kurta', 'Elastic-Back Pant', 'Side Slit Reinforcement'],
      },
      {
        id: 'ch-2',
        name: 'Traditional Pleated Patiala Chudithar',
        subtitle: 'Authentic Punjabi & Tamil Boutique Fit',
        tag: 'FESTIVE CLASSIC',
        description:
          'Full-gather pleated salwar paired with a neat darted kameez and finished 4-side dupatta lace.',
        image: '/images/nalmara/hd/cat_kurti_sets_hd.jpg',
        specs: ['Generous Bottom Pleats', 'Pure Cotton Lining', '4-Side Dupatta Pico'],
      },
    ],
    step1Label: '1. Kameez / Top Silhouette',
    step1Options: ['Straight Side-Slit Kameez', 'Princess-Darted Kurta', 'A-Line Flared Kurta', 'High-Slit Festive Kameez'],
    step2Label: '2. Bottom / Salwar Style',
    step2Options: ['Classic Chudithar (Chudi)', 'Straight Cigarette Pants', 'Wide Flared Palazzo', 'Full-Pleat Patiala Salwar'],
    step3Label: '3. Neck & Sleeve Trim',
    step3Options: ['Keyhole Neck + 3/4th Sleeves', 'Sweetheart + Elbow Sleeves', 'Collar Neck + Full Sleeves', 'V-Neck Lace + Short Sleeves'],
    step4SectionTitle: '4. Waistband & Suit Lining',
    step4ChoiceLabel: 'Bottom Waist Preference',
    step4Choices: ['Front Belt + Back Elastic', 'Full Soft Elastic Waist', 'Traditional Nada / Drawstring'],
    customInfoFields: [
      { key: 'topLining', label: 'Top Lining', placeholder: 'Select option', type: 'select', options: ['With Pure Cotton Top Lining', 'Without Lining'] },
      { key: 'dupattaFinish', label: 'Dupatta Edge', placeholder: 'Select finish', type: 'select', options: ['Pico + Corner Tassels', 'Lace Edging'] },
      { key: 'occasionDate', label: 'Needed Date', placeholder: 'Select date', type: 'date' },
    ],
    step5Label: '5. Chudithar Add-ons',
    addons: [
      'Deep Pocket Inside Pant & Kurti',
      '4-Side Dupatta Pico & Silk Corner Tassels',
      'Organza / Crochet Lace on Sleeves & Hem',
      'Reinforced Side-Slit Triangle Corners',
    ],
    measurementTitle: '6. Chudithar Top & Bottom Measurements (Inches)',
    measurementSubtitle: 'Include kameez length plus bottom pant/chudi length in inches.',
    measurementFields: WOMEN_ETHNIC_MEASUREMENT_FIELDS,
  },

  {
    slug: 'maxi',
    groupId: 'traditional-party-wear',
    groupTitle: '02 • Traditional & Party Wear',
    name: 'Maxi Dress Stitching',
    shortName: 'Maxi',
    titleLine1: 'CUSTOM MAXI',
    titleLine2: 'DRESS STITCHING',
    shortTag: 'FLOOR-LENGTH SILK & TIERED MAXI DRESSES',
    turnaround: '3–5 Business Days',
    description:
      'Breezy tiered, pleated, and empire-waist floor-length maxi dresses crafted with generous sweep, subtle shimmer borders, and breathable inner lining.',
    image: '/images/nalmara/stitching_card_ethnic.jpg',
    highlights: ['Floor-Length Tiered Flow', 'Elasticated or Fitted Waist', 'Full Crepe / Cotton Lining'],
    popularStyles: ['Tiered Ruffle Maxi', 'Empire Pleat Maxi', 'Silk Border Maxi', 'Maternity-Friendly Maxi'],
    lookbookSlides: [
      {
        id: 'mx-1',
        name: 'Royal Border Tiered Silk Maxi',
        subtitle: 'Dramatic Multi-Tier Flowing Sweep',
        tag: 'CUSTOMER LOVED',
        description:
          'Tailored with graduated gathered tiers that catch movement gracefully while feeling feather-light for temple visits and parties.',
        image: '/images/nalmara/stitching_card_ethnic.jpg',
        specs: ['Graduated Gather Tiers', 'Breathable Lining', 'Concealed Back Zip'],
      },
      {
        id: 'mx-2',
        name: 'Ruffled Sweetheart Maxi Dress',
        subtitle: 'Soft Empire Waist Silhouette',
        tag: 'PARTY COMFORT',
        description:
          'High empire waistline elongates the silhouette and makes it a versatile favorite for celebrations and maternity shoots.',
        image: '/images/nalmara/hd/cat_dresses_gowns_hd.jpg',
        specs: ['Empire Waistline', 'Puff / Flutter Sleeves', 'Custom Floor Length'],
      },
    ],
    step1Label: '1. Maxi Bodice & Skirt Type',
    step1Options: ['3-Tier Gathered Maxi', 'Pleated Empire-Waist Maxi', 'Full Circular Flare Maxi', 'Wrap-Style Surplice Maxi'],
    step2Label: '2. Neckline Style',
    step2Options: ['Square / Sweetheart Neck', 'Deep V-Wrap Neck', 'Classic Round Back Tie', 'Halter / Keyhole Neck'],
    step3Label: '3. Sleeve Style',
    step3Options: ['Flutter / Butterfly Sleeves', 'Smocked Puff Sleeves', '3/4th Sheer Sleeves', 'Strappy / Sleeveless'],
    step4SectionTitle: '4. Closure & Length Customization',
    step4ChoiceLabel: 'Bodice Closure',
    step4Choices: ['Side Concealed Zip', 'Smocked Elastic Stretch Back', 'Back Zip + Waist Sash Tie'],
    customInfoFields: [
      { key: 'feedingOpt', label: 'Nursing Access', placeholder: 'Select option', type: 'select', options: ['Standard (No Zip)', 'Dual Concealed Feeding Zips'] },
      { key: 'sweepPref', label: 'Bottom Sweep', placeholder: 'Select sweep', type: 'select', options: ['Extra Grand Tiered Flare', 'Standard Comfortable Flow'] },
      { key: 'occasionDate', label: 'Target Date', placeholder: 'Select date', type: 'date' },
    ],
    step5Label: '5. Maxi Dress Add-ons',
    addons: [
      'Matching Tied Waist Sash / Fabric Belt',
      'Dual Concealed Maternity / Feeding Zips',
      'Deep Hidden Side Seam Pocket',
      'Delicate Zari or Lace Border Hem Trim',
    ],
    measurementTitle: '6. Maxi Dress Measurements (Inches)',
    measurementSubtitle: 'Let us know your height (with or without heels) for exact ankle clearance.',
    measurementFields: WOMEN_ETHNIC_MEASUREMENT_FIELDS,
  },

  {
    slug: 'gown',
    groupId: 'traditional-party-wear',
    groupTitle: '02 • Traditional & Party Wear',
    name: 'Party Gown Stitching',
    shortName: 'Gown',
    titleLine1: 'COUTURE PARTY',
    titleLine2: 'GOWN STITCHING',
    shortTag: 'RECEPTION, ENGAGEMENT & ANARKALI GOWNS',
    turnaround: '4–6 Business Days',
    description:
      'Showstopping reception, sangeet, and party gowns constructed with kalidar flare, optional structured can-can underskirts, padded corsets, and trailing silhouettes.',
    image: '/images/nalmara/hd/cat_dresses_gowns_hd.jpg',
    highlights: ['Can-Can Structured Volume', 'Built-In Molded Cups', 'Kalidar Floor Flare'],
    popularStyles: ['16-Kali Party Gown', 'Organza Cape Gown', 'Ballroom Reception Gown', 'Belted Festive Gown'],
    lookbookSlides: [
      {
        id: 'gn-1',
        name: 'Grand 16-Kali Reception Gown',
        subtitle: 'Royal Flare with Optional Can-Can Lift',
        tag: 'RECEPTION FAVORITE',
        description:
          'Sixteen precision-joined vertical panels create seamless ballroom volume paired with a contoured padded bodice.',
        image: '/images/nalmara/hd/cat_dresses_gowns_hd.jpg',
        specs: ['16-Kali Panel Flare', 'Detachable Can-Can Skirt', 'Padded Bodice'],
      },
      {
        id: 'gn-2',
        name: 'Shimmery Organza Cape Gown',
        subtitle: 'Dramatic Draped Shoulder Trail',
        tag: 'DESIGNER EDIT',
        description:
          'Modern evening gown finished with flowing sheer cape sleeves and shimmering sequin or zari waist belt.',
        image: '/images/nalmara/hd/prod_party_wear_gown_hd.jpg',
        specs: ['Attached / Detachable Cape', 'Double Satin + Cotton Lining', 'Concealed Zipper'],
      },
    ],
    step1Label: '1. Gown Silhouette',
    step1Options: ['16-Kali Anarkali Gown', 'Pleated Ballroom Gown', 'Cape Sleeve Reception Gown', 'Saree-Draped Indo-Gown'],
    step2Label: '2. Bodice Neckline',
    step2Options: ['Illusion Sheer Yoke', 'Deep Sweetheart', 'Off-Shoulder / Boat Portrait', 'V-Neck Princess Seam'],
    step3Label: '3. Sleeve Architecture',
    step3Options: ['3/4th Fitted Sheer Sleeves', 'Flowing Cape Sleeves', 'Full Churidar Sleeves', 'Sleeveless / Strappy'],
    step4SectionTitle: '4. Volume & Structure Settings',
    step4ChoiceLabel: 'Underskirt & Cups',
    step4Choices: ['Padded Bodice + Built-in Can-Can', 'Padded + Detachable Can-Can', 'Padded without Can-Can'],
    customInfoFields: [
      { key: 'heelHeight', label: 'Heel / Sandal Height', placeholder: 'e.g. 2 inches', type: 'text' },
      { key: 'dupattaOpt', label: 'Matching Dupatta', placeholder: 'Select option', type: 'select', options: ['Gown Only', 'Include Scallop Edge Dupatta'] },
      { key: 'occasionDate', label: 'Event Date', placeholder: 'Select date', type: 'date' },
    ],
    step5Label: '5. Party Gown Add-ons',
    addons: [
      'Structured Multi-Layer Stiff Can-Can',
      'Handcrafted Zari or Embroidered Waist Belt',
      'Molded Soft Couture Cups Inside Bodice',
      'Extra Sweep Trail / Matching Net Dupatta Trim',
    ],
    measurementTitle: '6. Party Gown Measurements (Inches)',
    measurementSubtitle: 'Include your footwear heel height so the hem skims the floor impeccably.',
    measurementFields: WOMEN_ETHNIC_MEASUREMENT_FIELDS,
  },

  {
    slug: 'lehenga',
    groupId: 'traditional-party-wear',
    groupTitle: '02 • Traditional & Party Wear',
    name: 'Lehenga & Half Saree Stitching',
    shortName: 'Lehenga',
    titleLine1: 'LEHENGA CHOLI &',
    titleLine2: 'HALF SAREE STUDIO',
    shortTag: '16-KALI LEHENGA, CHOLI & LANGA VONI',
    turnaround: '4–6 Business Days',
    description:
      'Grand kalidar bridal lehengas, custom embroidered cholis, and South Indian Pattu Half Saree (Langa Voni / Dhavani) sets finished with statement latkans and can-can lift.',
    image: '/images/nalmara/hd/cat_lehengas_hd.jpg',
    highlights: ['Kalidar Skirt Architecture', 'Custom Choli Blouse', 'Can-Can & Heavy Tassels'],
    popularStyles: ['Bridal Kalidar Lehenga', 'Box-Pleat Half Saree', 'Saree-to-Lehenga Reuse', 'Crop Top Skirt Set'],
    lookbookSlides: [
      {
        id: 'lh-1',
        name: '16-Kali Bridal Lehenga Choli',
        subtitle: 'Grand Zari Border Sweep & Sculpted Choli',
        tag: 'BRIDAL COUTURE',
        description:
          'Rich kalidar lehenga lined with satin and pure cotton, paired with an exact-fit choli and handmade bridal dori tassels.',
        image: '/images/nalmara/hd/cat_lehengas_hd.jpg',
        specs: ['16-Kali Skirt Flare', 'Triple Skirt Lining', 'Handcrafted Bridal Latkans'],
      },
      {
        id: 'lh-2',
        name: 'South Indian Pattu Half Saree (Langa Voni)',
        subtitle: 'Crisp Box-Pleat Pavadai & Matched Blouse',
        tag: 'HERITAGE EDIT',
        description:
          'Traditional Langa Voni skirt tailored with pre-set drape pleats and a zari-piped dhavani ready in minutes.',
        image: '/images/nalmara/hd/prod_lehenga_choli_hd.jpg',
        specs: ['Crisp Box Pleats', 'Matched Silk Blouse', 'Pre-Pleated Dhavani'],
      },
    ],
    step1Label: '1. Lehenga Skirt Style',
    step1Options: ['16-Kali Bridal Lehenga', 'Box-Pleat Langa / Half Saree', 'Double-Layer Circular Flare', 'Pre-Pleated Dhavani Set'],
    step2Label: '2. Matching Choli / Blouse Fit',
    step2Options: ['Padded Princess Sweetheart Choli', 'Deep Pot-Neck Dori Choli', 'Peplum Crop Choli', 'Boat-Neck Bridal Choli'],
    step3Label: '3. Waistband & Skirt Structure',
    step3Options: ['Side Zip + Satin Waistband + Nada', 'Can-Can Lift + Hard Buckram Hem', 'Full Comfort Elastic + Tie'],
    step4SectionTitle: '4. Dupatta & Transformation Options',
    step4ChoiceLabel: 'Dupatta / Dhavani Finishing',
    step4Choices: ['4-Side Zari Lace & Tassels', 'Pre-Pleated Shoulder Ready-to-Pin', 'Saree-Converted Skirt + Choli'],
    customInfoFields: [
      { key: 'waistBandType', label: 'Skirt Fit', placeholder: 'Select option', type: 'select', options: ['Tailored Exact Waist + Zip', 'Adjustable Drawstring + Hook'] },
      { key: 'choliNotes', label: 'Choli Length / Sleeve', placeholder: 'e.g. 14.5 in length, elbow sleeve', type: 'text' },
      { key: 'occasionDate', label: 'Ceremony Date', placeholder: 'Select date', type: 'date' },
    ],
    step5Label: '5. Lehenga & Half Saree Add-ons',
    addons: [
      'Structured Multi-Layer Stiff Can-Can Inside Skirt',
      'Handcrafted Zardozi Side Tassels & Pearl Latkans',
      'Hard Buckram Canvas Reinforcement on Skirt Hem',
      '4-Side Contrast Piping & Pre-Pleated Dupatta Set',
    ],
    measurementTitle: '6. Lehenga Skirt & Choli Measurements (Inches)',
    measurementSubtitle: 'Include both blouse/choli measurements and waist-to-floor skirt length.',
    measurementFields: [
      ...WOMEN_ETHNIC_MEASUREMENT_FIELDS,
      { key: 'blouseLength', label: 'Choli / Blouse Length (in)', placeholder: 'e.g. 14.5', hint: 'Shoulder to choli hem' },
    ],
  },

  {
    slug: 'western-dress',
    groupId: 'traditional-party-wear',
    groupTitle: '02 • Traditional & Party Wear',
    name: 'Western Dress Stitching',
    shortName: 'Western Dress',
    titleLine1: 'WESTERN &',
    titleLine2: 'FUSION DRESSES',
    shortTag: 'MIDI, A-LINE, JUMPSUITS & INDO-WESTERN',
    turnaround: '3–5 Business Days',
    description:
      'Chic custom-tailored western and Indo-western dresses including midi wrap dresses, structured A-line party dresses, co-ord sets, and brocade skirts crafted to your exact fit.',
    image: '/images/nalmara/hd/festive_model_hd.jpg',
    highlights: ['Clean Concealed Zippers', 'Structured Princess Seams', 'Fusion Silk & Crepe'],
    popularStyles: ['Midi Wrap Dress', 'Fit & Flare Party Dress', 'Indo-Western Co-ord', 'Peplum Jumpsuit'],
    lookbookSlides: [
      {
        id: 'wd-1',
        name: 'Fit & Flare Midi Party Dress',
        subtitle: 'Tailored Bodice & Flowing Skirt Sweep',
        tag: 'CHIC SILHOUETTE',
        description:
          'Clean western cut with sculpted bust darts, hidden side pockets, and a crisp knee or calf-length skirt.',
        image: '/images/nalmara/hd/festive_model_hd.jpg',
        specs: ['Contoured Bodice Darts', 'Concealed Zipper', 'Side Seam Pockets'],
      },
      {
        id: 'wd-2',
        name: 'Brocade Indo-Western Crop & Skirt',
        subtitle: 'Modern Festive Fusion Tailoring',
        tag: 'FUSION TREND',
        description:
          'Combines rich South Indian zari brocade fabrics with crisp western shirt collars, halter tops, or belted midi skirts.',
        image: '/images/nalmara/hd/cat_dresses_gowns_hd.jpg',
        specs: ['Indo-Western Fusion', 'Breathable Cotton Lining', 'Custom Length Cut'],
      },
    ],
    step1Label: '1. Dress Silhouette',
    step1Options: ['Fit & Flare Midi Dress', 'Faux-Wrap Ruffled Dress', 'Structured Shirt / Collar Dress', '2-Piece Indo-Western Co-ord'],
    step2Label: '2. Neckline & Waist',
    step2Options: ['Square / Sweetheart Bodice', 'Collar V-Neck with Tie Belt', 'Crisp Boat / Scoop Neck', 'Cowl / Wrap Neckline'],
    step3Label: '3. Sleeve Styling',
    step3Options: ['Short Tulip / Cap Sleeves', 'Puff Elasticated Sleeves', '3/4th Balloon Sleeves', 'Sleeveless Tank / Straps'],
    step4SectionTitle: '4. Closure & Pocket Specs',
    step4ChoiceLabel: 'Dress Finishing',
    step4Choices: ['Side Concealed Zip + Pockets', 'Back Zip + Satin Belt', 'Wrap Tie Waist + Smocked Back'],
    customInfoFields: [
      { key: 'dressHem', label: 'Hemline', placeholder: 'Select hem', type: 'select', options: ['Knee Length (38–40 in)', 'Midi / Calf (45–47 in)', 'Above Knee (35 in)'] },
      { key: 'slitPref', label: 'Side / Front Slit', placeholder: 'e.g. Subtle side slit or none', type: 'text' },
      { key: 'occasionDate', label: 'Target Date', placeholder: 'Select date', type: 'date' },
    ],
    step5Label: '5. Western Dress Add-ons',
    addons: [
      'Concealed In-Seam Side Pockets',
      'Removable Matching Fabric Waist Belt',
      'Bra-Strap Holder Loops Inside Shoulders',
      'Soft Mulmul Cotton Inner Lining',
    ],
    measurementTitle: '6. Western Dress Measurements (Inches)',
    measurementSubtitle: 'Precision shoulder, bust, waist, and hip measurements ensure tailored boutique poise.',
    measurementFields: WOMEN_ETHNIC_MEASUREMENT_FIELDS,
  },

  {
    slug: 'saree-converted-long-top-chudithar',
    groupId: 'traditional-party-wear',
    groupTitle: '02 • Traditional & Party Wear',
    name: 'Saree Converted Long Top & Chudithar',
    shortName: 'Saree Conversion',
    titleLine1: 'SAREE CONVERTED',
    titleLine2: 'LONG TOP & CHUDITHAR',
    shortTag: 'TRANSFORM CHERISHED SAREES INTO DESIGNER WEAR',
    turnaround: '4–6 Business Days',
    description:
      'Breathe vibrant new life into cherished silk, organza, or georgette sarees — skillfully re-patterned into custom Long Tops, Chudithars, Anarkalis, or Lehenga Sets preserving original zari pallus.',
    image: '/images/nalmara/hd/prod_designer_saree_hd.jpg',
    highlights: ['Preserves Zari Pallu & Borders', 'Full Mulmul Cotton Lining', 'Custom Matching Dupatta'],
    popularStyles: ['Saree to Long Top', 'Saree to Chudithar Set', 'Pattu Saree to Gown', 'Mom-Daughter Twin Set'],
    lookbookSlides: [
      {
        id: 'sc-1',
        name: 'Silk Saree to Kalidar Long Top',
        subtitle: 'Zari Pallu Framed Perfectly on Yoke & Hem',
        tag: 'HERITAGE REUSE',
        description:
          'We carefully map your saree’s woven zari pallu onto the front yoke or grand flared border so every inch of heritage weaving shines.',
        image: '/images/nalmara/hd/prod_designer_saree_hd.jpg',
        specs: ['Zero-Waste Pallu Placement', 'Pure Cotton Inner Lining', 'Reinforced Borders'],
      },
      {
        id: 'sc-2',
        name: 'Silk Saree to Chudithar & Matching Dupatta',
        subtitle: '2-Piece or 3-Piece Complete Conversion',
        tag: 'FULL MAKEOVER',
        description:
          'Convert a 6.3m saree into a tailored kurta + straight pant or keep the pallu intact as a rich woven dupatta.',
        image: '/images/nalmara/hd/cat_kurti_sets_hd.jpg',
        specs: ['Optional Dupatta Save', 'Crisp Piping Trim', 'Custom Pant / Salwar'],
      },
    ],
    step1Label: '1. Conversion Outfit Choice',
    step1Options: ['Grand Flared Long Top / Gown', 'Chudithar Top + Pant + Dupatta', 'Half-Saree Skirt + Blouse', 'Mom & Daughter Matching Combos'],
    step2Label: '2. How Should We Use the Zari Pallu?',
    step2Options: ['Highlight Pallu on Dress Hem & Sleeves', 'Use Pallu for Front Yoke Design', 'Keep Pallu as Separate Dupatta', 'Create Matching Kids Frock from Pallu'],
    step3Label: '3. Neck & Sleeve Design',
    step3Options: ['Sweetheart + Elbow Border Sleeve', 'Potli Collar + 3/4th Sleeve', 'Boat Neck + Puff Sleeve', 'Keyhole Neck + Full Sleeve'],
    step4SectionTitle: '4. Saree Fabric & Lining Requirements',
    step4ChoiceLabel: 'Inner Lining Support',
    step4Choices: ['Full Pure Cotton + Crepe Support', 'Full Pre-Washed Mulmul Lining', 'Padded Bodice + Cotton Skirt Lining'],
    customInfoFields: [
      { key: 'sareeFabric', label: 'Saree Material Type', placeholder: 'e.g. Pure Silk / Georgette / Chiffon', type: 'text' },
      { key: 'extraFabric', label: 'Extra Material Included?', placeholder: 'Select option', type: 'select', options: ['Saree Only (We Supply Lining)', 'Saree + Contrast Velvet/Silk Bit'] },
      { key: 'occasionDate', label: 'Target Date', placeholder: 'Select date', type: 'date' },
    ],
    step5Label: '5. Saree Conversion Add-ons',
    addons: [
      'Matching Cloth Belt or Zari Waist Patta',
      'Handcrafted Potli Buttons from Saree Border',
      'Can-Can Flare Under Saree Gown',
      'Deep Hidden Phone Pocket in Skirt / Kurti',
    ],
    measurementTitle: '6. Saree Conversion Measurements (Inches)',
    measurementSubtitle: 'Send your saree photo on WhatsApp after submitting so our cutter plans pallu placement.',
    measurementFields: WOMEN_ETHNIC_MEASUREMENT_FIELDS,
  },

  {
    slug: 'saree-pre-pleating',
    groupId: 'traditional-party-wear',
    groupTitle: '02 • Traditional & Party Wear',
    name: 'Saree Pre-Pleating & Box Folding',
    shortName: 'Saree Pre-Pleating',
    titleLine1: 'SAREE PRE-PLEATING',
    titleLine2: '& BOX FOLDING',
    shortTag: 'READY-TO-DRAPE IN 2 MINUTES • THOOTHUKUDI STUDIO',
    turnaround: '1–2 Business Days',
    description:
      'Thoothukudi’s premier saree pre-pleating, steam-iron box folding, fall & pico, and bridal kuchu finishing service — pre-set to your exact waist-to-floor height so silk and designer sarees drape effortlessly in under two minutes.',
    image: '/images/nalmara/hero_slide_4_silk_sarees.jpg',
    highlights: ['2-Minute Easy Bridal Drape', 'Steam-Ironed Razor-Crisp Pleats', 'Travel-Safe Box Folding'],
    popularStyles: [
      'Bridal Silk Saree Pre-Pleat',
      'Floating Pallu Box Fold',
      'Mermaid & Slim Fit Pre-Pleat',
      'Fall, Pico & Kuchu Combo',
    ],
    lookbookSlides: [
      {
        id: 'spp-1',
        name: 'Bridal Silk Saree Pre-Pleating',
        subtitle: 'Precision Shoulder Pallu & Crisp Center Pleats',
        tag: 'MOST BOOKED',
        description:
          'Heavy Muhurtham and Reception pattu sarees pre-pleated to your exact height and heel drop, finished with safety-pin markers for instant 2-minute wearing.',
        image: '/images/nalmara/hero_slide_4_silk_sarees.jpg',
        specs: ['Zero-Damage Steam Press', 'Custom Waist Tuck & Height', 'Pinned Shoulder Pallu'],
      },
      {
        id: 'spp-2',
        name: 'Compact Travel-Safe Saree Box Folding',
        subtitle: 'Crease-Free Packing for Destination Weddings',
        tag: 'TRAVEL READY',
        description:
          'Folded neatly in acid-free protective butter paper inside a bridal gift box so pleats remain razor-sharp even after long-distance travel.',
        image: '/images/nalmara/hd/prod_designer_saree_hd.jpg',
        specs: ['Moisture-Safe Butter Paper', 'Ready-to-Wear Tags', '1–2 Days Express Turnaround'],
      },
    ],
    step1Label: '1. Select Pre-Pleating & Pallu Style',
    step1Options: [
      'Classic Box-Folded Bridal Pre-Pleat',
      'Narrow Modern Silhouette Pallu',
      'Wide Floating Pallu Style',
      'Ulta / Bengali / Seedha Pallu Drape',
    ],
    step2Label: '2. Finishing & Edging Required',
    step2Options: [
      'Pre-Pleating + Box Folding Only',
      'Pre-Pleating + Saree Fall & Pico',
      'Pre-Pleating + Bridal Tassels (Kuchu)',
      'Complete Bridal Prep (Fall, Pico, Kuchu & Box Fold)',
    ],
    step3Label: '3. Saree Fabric Type',
    step3Options: [
      'Pure Silk / Pattu Saree',
      'Soft Silk / Tissue / Organza',
      'Festive / Designer Embroidered',
      'Cotton / Linen Saree Collection',
    ],
    step4SectionTitle: '4. Height, Heel Allowance & Drape Side',
    step4ChoiceLabel: 'Preferred Pallu Side',
    step4Choices: ['Standard Left Shoulder Pallu', 'Seedha / Gujarati Right Pallu', 'Both Pallu & Waist Pins Included'],
    customInfoFields: [
      { key: 'heelHeight', label: 'Heel / Footwear Height', placeholder: 'Select option', type: 'select', options: ['Flat Sandals (0 in)', 'Low Heels (1.5 in)', 'Medium Heels (2.5 in)', 'High Wedges (3+ in)'] },
      { key: 'sareeCount', label: 'Number of Sarees', placeholder: 'e.g. 2 bridal sarees', type: 'text' },
      { key: 'occasionDate', label: 'Ceremony / Function Date', placeholder: 'Select date', type: 'date' },
    ],
    step5Label: '5. Saree Pre-Pleating Studio Add-ons',
    addons: [
      'Steam Press & Starch-Free Silk Conditioning',
      'Hand-Knotted Silk Thread Tassels (Kuchu)',
      'Matched Cotton Saree Fall & Neat Pico Edging',
      'Travel Gift Box with Labelled Wearing Sequence',
    ],
    measurementTitle: '6. Exact Height & Waist Measurements (Inches)',
    measurementSubtitle: 'Measure waist-to-floor while wearing your event footwear for crisp ground-skimming pleats.',
    measurementFields: [
      { key: 'waistToFloor', label: 'Navel / Waist to Floor (in)', placeholder: 'e.g. 40.5', hint: 'Measure with event footwear on' },
      { key: 'waistRound', label: 'Waist Round (in)', placeholder: 'e.g. 31', hint: 'Where saree skirt is tucked' },
      { key: 'hipRound', label: 'Hip Round (in)', placeholder: 'e.g. 39', hint: 'Around fullest hip' },
      { key: 'shoulderToWaist', label: 'Shoulder to Pallu Drop (in)', placeholder: 'e.g. 36', hint: 'Desired back pallu length' },
      { key: 'blouseBust', label: 'Bust Round for Pallu Width (in)', placeholder: 'e.g. 36', hint: 'Helps size shoulder pleats' },
    ],
  },

  // =====================================================================
  // GROUP 03: CHILDREN'S WEAR (4 SUB-PAGES)
  // =====================================================================
  {
    slug: 'kids-gown',
    groupId: 'childrens-wear',
    groupTitle: "03 • Children's Wear",
    name: "Girls' Gown & Birthday Frocks",
    shortName: 'Kids Gown',
    titleLine1: "GIRLS' GOWN &",
    titleLine2: 'BIRTHDAY FROCKS',
    shortTag: 'SOFT COTTON LINED PARTY & PRINCESS GOWNS',
    turnaround: '3–5 Business Days',
    description:
      'Fairytale butterfly gowns, layered tulle birthday frocks, and organza party dresses handcrafted with itch-free 100% pure cotton lining against your child’s delicate skin.',
    image: '/images/nalmara/hd/hero_butterfly_gown.jpg',
    highlights: ['Zero-Itch Cotton Lining', 'Concealed Soft Zipper', 'Adjustable Back Sash Bow'],
    popularStyles: ['Butterfly Tulle Gown', 'Organza Layer Frock', 'High-Low Trail Gown', 'Floral Appliqué Dress'],
    lookbookSlides: [
      {
        id: 'kg-1',
        name: 'Royal Purple Butterfly Birthday Gown',
        subtitle: 'Dreamy Layered Net with Pure Cotton Comfort',
        tag: 'BIRTHDAY FAVORITE',
        description:
          'Multi-layered butterfly & floral net frock completely backed by soft breathable mulmul cotton with concealed scratch-free seams.',
        image: '/images/nalmara/hd/hero_butterfly_gown.jpg',
        specs: ['100% Cotton Skin Lining', 'Adjustable Waist Ribbon', 'Zero Scratch Seams'],
      },
      {
        id: 'kg-2',
        name: 'Flared Organza Princess Ball Gown',
        subtitle: 'Pastel Shimmer & Statement Back Bow',
        tag: 'PARTY COUTURE',
        description:
          'Voluminous twirl-friendly birthday frock featuring puff organza sleeves and an oversized satin tie bow at the back.',
        image: '/images/nalmara/hd/prod_kids_frock_hd.jpg',
        specs: ['Twirl-Ready Flare', 'Oversized Back Bow', 'Hidden Soft Zip'],
      },
    ],
    step1Label: '1. Gown / Frock Silhouette',
    step1Options: ['Full Floor-Length Ball Gown', 'Knee-Length Party Frock', 'High-Low Princess Trail', 'Mom & Daughter Twining Gown'],
    step2Label: '2. Neck & Bodice Detailing',
    step2Options: ['Round Neck with Satin Sash Bow', 'Floral Pearl Yoke', 'Sweetheart Ruffle Collar', 'Peter Pan Cutout'],
    step3Label: '3. Kids Sleeve Preference',
    step3Options: ['Flutter Butterfly Sleeves', 'Puff Organza Sleeves', 'Cap Sleeves', 'Sleeveless Straps + Bow'],
    step4SectionTitle: '4. Kid-Safe Comfort Finishing',
    step4ChoiceLabel: 'Inner Lining & Fit Margin',
    step4Choices: ['Double Soft Mulmul + Growth Margin', 'Cotton Lining + Gentle Kids Can-Can', 'Cotton Lining Only (Soft Fall)'],
    customInfoFields: [
      { key: 'ageGroup', label: 'Age Bracket', placeholder: 'Select age', type: 'select', options: ['1–3 Years (Toddler)', '4–7 Years', '8–12 Years', '13–15 Years (Teen)'] },
      { key: 'colorTheme', label: 'Party Color Theme', placeholder: 'e.g. Lavender, Rani Pink, Ivory Gold', type: 'text' },
      { key: 'birthdayDate', label: 'Birthday / Event Date', placeholder: 'Select date', type: 'date' },
    ],
    step5Label: "5. Girls' Gown Add-ons",
    addons: [
      'Matching Handmade Hair Bow or Headband',
      'Detachable Satin Statement Back Bow',
      '3D Butterfly / Flower Appliqué Cluster',
      'Soft Concealed Growth Margins (1.5 in extra)',
    ],
    measurementTitle: '6. Kids Gown Measurements (Inches)',
    measurementSubtitle: 'Share your child’s chest, waist, and dress length — we always add gentle ease for growth.',
    measurementFields: KIDS_MEASUREMENT_FIELDS,
  },

  {
    slug: 'pattu-pavadai',
    groupId: 'childrens-wear',
    groupTitle: "03 • Children's Wear",
    name: 'Pattu Pavadai & Sattai Stitching',
    shortName: 'Pattu Pavadai',
    titleLine1: 'PATTU PAVADAI',
    titleLine2: '& SATTAI ATELIER',
    shortTag: 'TRADITIONAL SOUTH INDIAN KIDS SILK HERITAGE',
    turnaround: '3–4 Business Days',
    description:
      'Authentic South Indian Pattu Pavadai Sattai stitched with razor-crisp box pleats, adjustable growth-friendly yokes, contrast zari piping, and ultra-soft breathable cotton lining.',
    image: '/images/nalmara/stitching_card_kids.jpg',
    highlights: ['Growth-Friendly Shoulder Tucks', 'Crisp Box-Pleat Pavadai', 'Pure Cotton Skin Lining'],
    popularStyles: ['Attached Sattai Pavadai', 'Traditional 2-Piece Set', 'Aari Collar Sattai', 'Puff Sleeve Pavadai'],
    lookbookSlides: [
      {
        id: 'pp-1',
        name: 'Traditional Pattu Pavadai Sattai',
        subtitle: 'Crisp Zari Border Box Pleats & Velvet Yoke',
        tag: 'TEMPLE & FESTIVE',
        description:
          'Classic Tamil Nadu silk pavadai with an attached cotton petticoat strap or elastic waist plus concealed 2-inch growth tucks.',
        image: '/images/nalmara/stitching_card_kids.jpg',
        specs: ['2-Inch Growth Tucks', 'Soft Cotton Lining', 'Matching Potli Tassels'],
      },
      {
        id: 'pp-2',
        name: 'Kasu & Peacock Yoke Pattu Pavadai',
        subtitle: 'Festive Designer Sattai Cut',
        tag: 'CUSTOM HIT',
        description:
          'Blouse-top finished with neat puffed sleeves, traditional silk border bands, and adorable handmade back tassels.',
        image: '/images/nalmara/hd/cat_kidswear_hd.jpg',
        specs: ['Puff Border Sleeves', 'Back Silk Dori Tie', 'Non-Scratch Zari Sealing'],
      },
    ],
    step1Label: '1. Pattu Pavadai Construction',
    step1Options: ['Traditional 2-Piece (Skirt + Sattai)', 'Attached Cotton Petticoat + Blouse', 'One-Piece Jacket Pattu Dress', 'Peplum Koti Style Pavadai'],
    step2Label: '2. Sattai / Top Design',
    step2Options: ['Round Back Tie-Up with Dori', 'Classic Square / Pan Neck', 'Collar Neck with Potli Buttons', 'Sweetheart Zari Border Yoke'],
    step3Label: '3. Kids Sleeve Style',
    step3Options: ['Fluffy Puff Border Sleeves', 'Elbow Zari Border Sleeves', 'Cute Cap Sleeves', '3/4th Traditional Sleeves'],
    step4SectionTitle: '4. Waist & Growth Allowance',
    step4ChoiceLabel: 'Skirt Waist Preference',
    step4Choices: ['Soft Elastic + Shoulder Body Strap', 'Drawstring (Nada) Waistband', 'Buttoned Petticoat Skirt + Top'],
    customInfoFields: [
      { key: 'growthTucks', label: 'Growth Allowance', placeholder: 'Select option', type: 'select', options: ['Add Concealed Growth Tucks (1–2 in)', 'Exact Current Fit'] },
      { key: 'zariSeal', label: 'Zari Comfort Shield', placeholder: 'Select option', type: 'select', options: ['Seal Inside Zari Border with Cotton', 'Standard Lining'] },
      { key: 'festivalDate', label: 'Festival / Ceremony Date', placeholder: 'Select date', type: 'date' },
    ],
    step5Label: '5. Pattu Pavadai Add-ons',
    addons: [
      'Matching Silk Hair Bow & Wrist Tassel',
      'Extra Growth Tucks Inside Skirt Hem & Sattai Side',
      'Soft Cotton Shield Over Inner Zari Selvedge',
      'Traditional Silk Dori Latkans on Back Neck',
    ],
    measurementTitle: '6. Kids Pattu Pavadai Measurements (Inches)',
    measurementSubtitle: 'We tailor spacious growth tucks so your little one wears her pattu pavadai for multiple festivals.',
    measurementFields: KIDS_MEASUREMENT_FIELDS,
  },

  {
    slug: 'kids-lehenga',
    groupId: 'childrens-wear',
    groupTitle: "03 • Children's Wear",
    name: 'Kids Lehenga Choli Stitching',
    shortName: 'Kids Lehenga',
    titleLine1: 'KIDS LEHENGA',
    titleLine2: 'CHOLI STUDIO',
    shortTag: 'FESTIVE FLARE, SOFT CHOLI & MINI HALF SAREE',
    turnaround: '3–5 Business Days',
    description:
      'Adorable festive kalidar and pleated lehengas with soft cotton-lined cholis and lightweight net or silk dupattas designed so girls can dance and play all evening comfortably.',
    image: '/images/nalmara/hd/cat_kidswear_hd.jpg',
    highlights: ['Soft Elastic Skirt Comfort', 'Featherlight Dupatta', 'Tassel & Mirror Options'],
    popularStyles: ['Mini Kalidar Lehenga', 'Kids Half Saree Set', 'Peplum Crop Choli', 'Flared Silk Ghagra'],
    lookbookSlides: [
      {
        id: 'kl-1',
        name: 'Royal Mini Silk Lehenga & Choli',
        subtitle: 'Twirl-Ready Flare & Gentle Choli Fit',
        tag: 'WEDDING FAVORITE',
        description:
          'Rich pleated or panelled lehenga skirt paired with an easy-slip cotton-lined choli and cute silk tassels.',
        image: '/images/nalmara/hd/cat_kidswear_hd.jpg',
        specs: ['Soft Elastic Waist', 'Pure Mulmul Choli Lining', 'Custom Border Tassels'],
      },
      {
        id: 'kl-2',
        name: 'Junior Half Saree / Dhavani Ensemble',
        subtitle: 'Pre-Pinned Drape for Little Bridesmaids',
        tag: 'EASY DRAPE',
        description:
          'Pre-pleated lightweight dhavani attached gently at the shoulder so girls never trip or adjust pins during weddings.',
        image: '/images/nalmara/hd/cat_lehengas_hd.jpg',
        specs: ['Pre-Pinned Safety Drape', 'Matched Choli & Skirt', 'Breathable Cotton Base'],
      },
    ],
    step1Label: '1. Kids Lehenga Skirt Type',
    step1Options: ['Full Circular / Umbrella Lehenga', 'Multi-Panel Kalidar Ghagra', 'Junior Half-Saree + Pre-Pinned Dhavani', 'Tiered Ruffle Chaniya Choli'],
    step2Label: '2. Choli / Crop Top Style',
    step2Options: ['Traditional Tie-Back Choli', 'Peplum Frill Top', 'Off-Shoulder / Cold-Shoulder Choli', 'High Neck Embroidered Top'],
    step3Label: '3. Dupatta & Comfort Style',
    step3Options: ['Pre-Pleated Pinned Shoulder Dupatta', 'Lightweight Net Scallop Dupatta', 'No Dupatta (Cape Choli Style)'],
    step4SectionTitle: '4. Kid-Friendly Skirt & Choli Closure',
    step4ChoiceLabel: 'Closure Preference',
    step4Choices: ['Soft Elastic Waist + Side Tie Tassels', 'Back Hook Choli + Drawstring Skirt', 'Concealed Soft Side Zip'],
    customInfoFields: [
      { key: 'ageBracket', label: 'Child Age', placeholder: 'Select age', type: 'select', options: ['2–4 Years', '5–8 Years', '9–13 Years'] },
      { key: 'canCanNeed', label: 'Can-Can Lift', placeholder: 'Select option', type: 'select', options: ['No Can-Can (Soft Flow)', 'Light Covered Cotton Can-Can'] },
      { key: 'eventDate', label: 'Wedding / Event Date', placeholder: 'Select date', type: 'date' },
    ],
    step5Label: '5. Kids Lehenga Add-ons',
    addons: [
      'Matching Mini Potli Bag / Hair Clip Ribbon',
      'Cute pom-pom / Silk Tassels on Waist Tie',
      'Covered Soft Can-Can Lining (Zero Scratch)',
      'Pre-Pleated Safety-Pinned Dupatta Set',
    ],
    measurementTitle: '6. Kids Lehenga Measurements (Inches)',
    measurementSubtitle: 'Include skirt length from waist to ankle/shoe edge in inches.',
    measurementFields: KIDS_MEASUREMENT_FIELDS,
  },

  {
    slug: 'kids-western-dress',
    groupId: 'childrens-wear',
    groupTitle: "03 • Children's Wear",
    name: "Girls' Western Dress Stitching",
    shortName: 'Kids Western',
    titleLine1: "GIRLS' WESTERN",
    titleLine2: 'DRESS STUDIO',
    shortTag: 'CO-ORD SETS, A-LINE FROCKS & JUMPSUITS',
    turnaround: '3–4 Business Days',
    description:
      'Playful western frocks, peter-pan collar dresses, tiered cotton sundresses, and festive jumpsuits sewn with ultra-soft inner lining and durable child-safe stitching.',
    image: '/images/nalmara/hd/prod_kids_frock_hd.jpg',
    highlights: ['Breathable Pure Cotton Lining', 'Play-Proof Double Stitches', 'Cute Collar & Bow Trim'],
    popularStyles: ['Peter Pan Collar Dress', 'Tiered Sundress', 'Frill Skirt & Crop Co-ord', 'Party Jumpsuit'],
    lookbookSlides: [
      {
        id: 'kw-1',
        name: 'Tiered Cotton & Crepe Sundress',
        subtitle: 'Breezy Ruffle Straps & Smocked Comfort',
        tag: 'EVERYDAY CUTE',
        description:
          'Soft layered dress with stretchy smocked bodice and airy tiered skirt built for comfort in warm South Indian weather.',
        image: '/images/nalmara/hd/prod_kids_frock_hd.jpg',
        specs: ['Stretchy Smocked Fit', 'Pure Cotton Lining', 'Side Pocket Ready'],
      },
      {
        id: 'kw-2',
        name: 'A-Line Pleated Collar Dress',
        subtitle: 'Smart Boutique Tailoring for Girls',
        tag: 'CHIC FINISH',
        description:
          'Classic box-pleat western frock accented with rounded collars, puff sleeves, and covered buttons.',
        image: '/images/nalmara/hd/hero_butterfly_gown.jpg',
        specs: ['Rounded Collar Trim', 'Concealed Back Zip', 'Growth-Friendly Hem'],
      },
    ],
    step1Label: '1. Western Silhouette',
    step1Options: ['Tiered Sundress / Pinafore', 'A-Line Collar Frock', '2-Piece Top & Skirt Co-ord', 'Cute Ruffle Jumpsuit'],
    step2Label: '2. Neck & Waist Accent',
    step2Options: ['Peter Pan Collar + Sash Tie', 'Smocked Elastic Bodice', 'Square Neck with Bow Trim', 'Button-Front Shirt Dress'],
    step3Label: '3. Sleeve Preference',
    step3Options: ['Flutter / Ruffle Sleeves', 'Puff Cap Sleeves', 'Sleeveless Straps', '3/4th Bubble Sleeves'],
    step4SectionTitle: '4. Play-Comfort & Sizing Margin',
    step4ChoiceLabel: 'Lining & Fit Details',
    step4Choices: ['100% Pure Cotton Lining', 'Unlined Breathable Cotton', 'Cotton Lining + Concealed Zip'],
    customInfoFields: [
      { key: 'ageBracket', label: 'Age Bracket', placeholder: 'Select age', type: 'select', options: ['1–3 Years', '4–7 Years', '8–12 Years', '13–15 Years'] },
      { key: 'pocketReq', label: 'Pocket Option', placeholder: 'Select option', type: 'select', options: ['Add Cute Side Pockets', 'No Pockets'] },
      { key: 'needBy', label: 'Required Date', placeholder: 'Select date', type: 'date' },
    ],
    step5Label: '5. Kids Western Dress Add-ons',
    addons: [
      'Matching Fabric Scrunchie or Hair Bow',
      'Cute Deep Side Pockets for Little Treasures',
      'Covered Contrast Buttons & Bow Sash',
      'Extra 1.5-inch Hem Turn for Height Growth',
    ],
    measurementTitle: '6. Kids Western Dress Measurements (Inches)',
    measurementSubtitle: 'Tell us your child’s age and chest/length in inches for a carefree custom fit.',
    measurementFields: KIDS_MEASUREMENT_FIELDS,
  },
];

const SLUG_ALIAS_MAP: Record<string, string> = {
  // Group slugs
  'blouse-varieties': 'normal-blouse',
  'traditional-party-wear': 'long-top',
  'childrens-wear': 'kids-gown',
  // Legacy 6 stitching slugs mapped seamlessly so no existing links 404
  'saree-blouse-stitching': 'normal-blouse',
  'bridal-designer-blouses': 'embroidery-aari-work-blouse',
  'girls-frocks-gowns': 'kids-gown',
  'pavadai-sattai-pattu-pavadai': 'pattu-pavadai',
  'lehenga-choli-half-saree': 'lehenga',
  'kurti-salwar-stitching': 'chudithar',
  'saree-prepleating': 'saree-pre-pleating',
  'saree-box-folding': 'saree-pre-pleating',
};

export function getStitchingServiceBySlug(
  slug: string
): StitchingServiceConfig | undefined {
  const normalized = SLUG_ALIAS_MAP[slug] || slug;
  return STITCHING_SERVICES_CONFIG.find((s) => s.slug === normalized);
}
