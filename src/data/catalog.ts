import type {
  ApparelMenuItem,
  CategoryTile,
  LookbookFrame,
  Product,
} from '../types';

export const ANNOUNCEMENTS = [
  'EXTRA 10% SAVE ON PREPAID',
  'SHIPPING WORLD-WIDE',
  'WINTER SALE LIVE NOW',
];

// All image URLs verified against live Unsplash endpoints; video verified against Mixkit CDN.
export const HERO_MEDIA = {
  desktopImage:
    'https://images.unsplash.com/photo-1514564652994-565a3bf3a25b?auto=format&fit=crop&w=1800&q=85',
  mobileImage:
    'https://images.unsplash.com/photo-1520975661595-6453be3f7070?auto=format&fit=crop&w=1000&q=85',
  alt: 'Model wearing a dark hooded winter parka outdoors in snowfall',
  mobileAlt: 'Streetwear model in black leather jacket beside a classic red coupe',
};

export const CAMPAIGN_VIDEO = {
  src: 'https://assets.mixkit.co/videos/34424/34424-720.mp4',
  poster:
    'https://images.unsplash.com/photo-1548883354-94bcfe321cbb?auto=format&fit=crop&w=1600&q=80',
  headline: 'Content Might Make Your Old Clothes Jealous.',
};

export const FOOTER_OCEAN_IMAGE =
  'https://images.unsplash.com/photo-1743416417120-931d877eb895?auto=format&fit=crop&w=1600&q=80';

export const APPAREL_MENU_ITEMS: ApparelMenuItem[] = [
  {
    label: 'New Arrivals',
    category: 'new-arrivals',
    image:
      'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=75',
    alt: 'Rack of new arrival streetwear pieces',
    href: '#new-arrivals',
  },
  {
    label: 'Bottoms',
    category: 'bottoms',
    image:
      'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=400&q=75',
    alt: 'Stacked washed denim jeans',
    href: '#new-arrivals',
  },
  {
    label: 'T-Shirt',
    category: 't-shirt',
    image:
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=400&q=75',
    alt: 'Cream graphic streetwear t-shirt',
    href: '#new-arrivals',
  },
  {
    label: 'Coldverse',
    category: 'coldverse',
    image:
      'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=400&q=75',
    alt: 'Winter knit sweater and beanie flatlay',
    href: '#new-arrivals',
  },
  {
    label: 'Tank',
    category: 'tank',
    image:
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=400&q=75',
    alt: 'Black graphic street top',
    href: '#new-arrivals',
  },
];

export const PRODUCTS: Product[] = [
  // Section 4: New Arrivals
  {
    id: 'big-cap-bean-bag',
    name: 'Big Cap Bean Bag',
    price: 5999,
    compareAtPrice: 7499,
    discountPercent: 20,
    category: 'new-arrivals',
    image:
      'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=900&q=80',
    hoverImage:
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=80',
    alt: 'Structured white streetwear cap against neutral studio backdrop',
    sizes: ['ONE SIZE'],
    description:
      'Oversized cap-inspired statement piece built for lounge rooms and studio corners. Sample imagery shown as placeholder.',
    isNewArrival: true,
  },
  {
    id: 'vintage-marshal-jacket',
    name: 'Vintage Marshal Jacket',
    price: 3299,
    compareAtPrice: 5499,
    discountPercent: 40,
    category: 'coldverse',
    image:
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=80',
    hoverImage:
      'https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?auto=format&fit=crop&w=900&q=80',
    alt: 'Black structured moto jacket laid flat on white surface',
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'Heavyweight structured outer layer with metal zip hardware, tailored drop shoulders, and full inner lining.',
    isNewArrival: true,
    isVideoStrip: true,
  },
  {
    id: 'crimson-bloom-jacket',
    name: 'Crimson Bloom Jacket',
    price: 3299,
    compareAtPrice: 4999,
    discountPercent: 34,
    category: 'coldverse',
    image:
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=80',
    hoverImage:
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80',
    alt: 'Rust-red bomber jacket held in studio lighting',
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'Cropped boxy zip jacket with rib-knit collar and cuffs designed for layering over oversized tees and hoodies.',
    isNewArrival: true,
    isVideoStrip: true,
  },
  {
    id: 'faithful-white-hoodie',
    name: 'Faithful White Hoodie',
    price: 2599,
    compareAtPrice: 3999,
    discountPercent: 35,
    category: 'coldverse',
    image:
      'https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?auto=format&fit=crop&w=900&q=80',
    hoverImage:
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=900&q=80',
    alt: 'Crisp white pullover hoodie styled next to light-wash denim',
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'Relaxed-fit pullover hoodie cut in heavyweight fleece with double-lined hood and tonal ribbed hem.',
    isNewArrival: true,
    isVideoStrip: true,
  },
  {
    id: 'serenity-black-hoodie',
    name: 'Serenity Black Hoodie',
    price: 2899,
    compareAtPrice: 4499,
    discountPercent: 36,
    category: 'coldverse',
    image:
      'https://images.unsplash.com/photo-1578681994506-b8f463449011?auto=format&fit=crop&w=900&q=80',
    hoverImage:
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80',
    alt: 'Streetwear model wearing oversized black fleece top and bucket hat',
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'Deep charcoal-black oversized fleece with subtle chest branding and brushed interior built for daily cold weather.',
    isNewArrival: true,
    isVideoStrip: true,
  },
  {
    id: 'archive-denim',
    name: 'Archive Denim',
    price: 1199,
    compareAtPrice: 2499,
    discountPercent: 52,
    soldOut: true,
    category: 'bottoms',
    image:
      'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=80',
    hoverImage:
      'https://images.unsplash.com/photo-1516826957135-700dedea698c?auto=format&fit=crop&w=900&q=80',
    alt: 'Folded stack of light blue, raw indigo, and black denim jeans',
    sizes: ['28', '30', '32', '34'],
    description:
      'Wide-leg washed denim built with a relaxed seat, contrast stitching, and heavy cotton twill pocket bags.',
    isNewArrival: true,
    isVideoStrip: true,
  },
  {
    id: 'drift-graphic-tee',
    name: 'Drift Graphic Tee',
    price: 1299,
    compareAtPrice: 1999,
    discountPercent: 35,
    category: 't-shirt',
    image:
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=80',
    hoverImage:
      'https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?auto=format&fit=crop&w=900&q=80',
    alt: 'Off-white oversized tee with bold cobalt front graphic',
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'Boxy drop-shoulder graphic tee printed on heavyweight combed cotton with wide ribbed neckline.',
    isNewArrival: true,
    isVideoStrip: true,
  },
  {
    id: 'field-utility-parka',
    name: 'Field Utility Jacket',
    price: 3499,
    compareAtPrice: 5899,
    discountPercent: 41,
    category: 'winter-sale',
    image:
      'https://images.unsplash.com/photo-1548883354-94bcfe321cbb?auto=format&fit=crop&w=900&q=80',
    hoverImage:
      'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=900&q=80',
    alt: 'Olive hooded utility shell jacket worn outdoors',
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'Weather-ready hooded shell featuring dual bellow pockets, concealed storm placket, and adjustable cuffs.',
    isNewArrival: true,
  },

  // Extra category items so Apparel dropdown filters always show distinct pieces
  {
    id: 'bone-signal-tank',
    name: 'Bone Signal Tank',
    price: 899,
    compareAtPrice: 1499,
    discountPercent: 40,
    category: 'tank',
    image:
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=900&q=80',
    hoverImage:
      'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=900&q=80',
    alt: 'Black graphic street sleeveless tee with hand print',
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'Relaxed sleeveless graphic fit cut from breathable cotton jersey for warm days or jacket layering.',
  },
  {
    id: 'raw-concrete-tee',
    name: 'Concrete Core Tee',
    price: 999,
    compareAtPrice: 1699,
    discountPercent: 41,
    category: 't-shirt',
    image:
      'https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&w=900&q=80',
    hoverImage:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80',
    alt: 'White blank heavyweight t-shirt hanging against concrete wall',
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'Clean everyday blank cut with reinforced collar tape and structured drape.',
  },

  // Section 6: JEWELS 001
  {
    id: 'lunar-blade-pendant',
    name: 'Lunar Blade Pendant',
    price: 699,
    compareAtPrice: 1199,
    discountPercent: 42,
    category: 'jewels',
    image:
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80',
    hoverImage:
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=80',
    alt: 'Crescent pendant necklace layered on warm dark surface',
    sizes: ['FREE SIZE'],
    description:
      'Sculpted crescent pendant hung on a fine link chain finished for stacked everyday wear.',
    isJewelry: true,
  },
  {
    id: 'azure-phantom-adjustable',
    name: 'Azure Phantom Adjustable',
    price: 499,
    compareAtPrice: 899,
    discountPercent: 44,
    soldOut: true,
    category: 'jewels',
    image:
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=80',
    hoverImage:
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=80',
    alt: 'Deep blue gemstone silver-tone jewelry resting on dark green leaf',
    sizes: ['ADJUSTABLE'],
    description:
      'Open-band adjustable silhouette featuring a faceted azure centerpiece set in polished silver-tone alloy.',
    isJewelry: true,
  },
  {
    id: 'twin-serpent-adjustable',
    name: 'Twin Serpent Adjustable',
    price: 449,
    compareAtPrice: 799,
    discountPercent: 44,
    category: 'jewels',
    image:
      'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=900&q=80',
    hoverImage:
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=80',
    alt: 'Polished silver link piece reflecting against pure black surface',
    sizes: ['ADJUSTABLE'],
    description:
      'Flexible wrap-around statement band engineered to resize cleanly across fingers.',
    isJewelry: true,
  },
  {
    id: 'royal-crown',
    name: 'Royal Crown',
    price: 499,
    compareAtPrice: 849,
    discountPercent: 41,
    category: 'jewels',
    image:
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=80',
    hoverImage:
      'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=900&q=80',
    alt: 'Silver stone ring displayed inside a matte black box',
    sizes: ['US 7', 'US 8', 'US 9', 'US 10'],
    description:
      'High-relief signet band set with a clear bezel stone for subtle contrast against monochrome outfits.',
    isJewelry: true,
  },
  {
    id: 'reaper-pendant',
    name: 'Reaper Pendant',
    price: 799,
    compareAtPrice: 1299,
    discountPercent: 38,
    soldOut: true,
    category: 'jewels',
    image:
      'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&w=900&q=80',
    hoverImage:
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80',
    alt: 'Heavy link chain accessory styled on print editorial page',
    sizes: ['FREE SIZE'],
    description:
      'Bold heavyweight chain pendant built with a secure lobster clasp and anti-fade coating.',
    isJewelry: true,
  },
];

// Section 5: FUNK STORE category tiles
export const CATEGORY_TILES: CategoryTile[] = [
  {
    id: 'tile-winter-sale',
    label: 'Winter Sale',
    category: 'winter-sale',
    image:
      'https://images.unsplash.com/photo-1514564652994-565a3bf3a25b?auto=format&fit=crop&w=900&q=80',
    alt: 'Winter parka portrait in falling snow',
    href: '#new-arrivals',
  },
  {
    id: 'tile-new-arrivals',
    label: 'New Arrivals',
    category: 'new-arrivals',
    image:
      'https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=900&q=80',
    alt: 'Streetwear model in black leather jacket and dark shades',
    href: '#new-arrivals',
  },
  {
    id: 'tile-bottoms',
    label: 'Bottoms',
    category: 'bottoms',
    image:
      'https://images.unsplash.com/photo-1516826957135-700dedea698c?auto=format&fit=crop&w=900&q=80',
    alt: 'Model wearing distressed blue denim jeans in urban courtyard',
    href: '#new-arrivals',
  },
  {
    id: 'tile-jewels',
    label: 'Jewels 001',
    category: 'jewels',
    image:
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80',
    alt: 'Close-up of crescent pendant necklace',
    href: '#jewels-001',
  },
  {
    id: 'tile-coldverse',
    label: 'Coldverse',
    category: 'coldverse',
    image:
      'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=900&q=80',
    alt: 'Winter knitwear, beanie, and denim flatlay',
    href: '#new-arrivals',
  },
  {
    id: 'tile-tshirt',
    label: 'T-Shirt',
    category: 't-shirt',
    image:
      'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=900&q=80',
    alt: 'Hanging cotton t-shirts on wooden hangers',
    href: '#new-arrivals',
  },
  {
    id: 'tile-tanks',
    label: 'Tanks',
    category: 'tank',
    image:
      'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=900&q=80',
    alt: 'Dark graphic top styled against textured grey wall',
    href: '#new-arrivals',
  },
];

// Section 8: FUNK FRAMES lookbook gallery linked to products
export const LOOKBOOK_FRAMES: LookbookFrame[] = [
  {
    id: 'frame-1',
    title: 'Midnight Leather Look',
    caption: 'Vintage Marshal Jacket',
    image:
      'https://images.unsplash.com/photo-1520975661595-6453be3f7070?auto=format&fit=crop&w=1200&q=85',
    alt: 'Model wearing black leather jacket standing beside red vintage car',
    productId: 'vintage-marshal-jacket',
  },
  {
    id: 'frame-2',
    title: 'Crimson Contrast',
    caption: 'Crimson Bloom Jacket',
    image:
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85',
    alt: 'Model in red top and black oversized outer layer against deep blue sky',
    productId: 'crimson-bloom-jacket',
  },
  {
    id: 'frame-3',
    title: 'Off-White Drop',
    caption: 'Faithful White Hoodie',
    image:
      'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=900&q=85',
    alt: 'Model seated in layered camel coat, white top, and relaxed denim',
    productId: 'faithful-white-hoodie',
  },
  {
    id: 'frame-4',
    title: 'Court Yellow Set',
    caption: 'Serenity Black Hoodie',
    image:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85',
    alt: 'Streetwear tracksuit photographed beside an outdoor basketball hoop',
    productId: 'serenity-black-hoodie',
  },
  {
    id: 'frame-5',
    title: 'Denim Street Cut',
    caption: 'Archive Denim',
    image:
      'https://images.unsplash.com/photo-1516826957135-700dedea698c?auto=format&fit=crop&w=900&q=85',
    alt: 'Model in distressed blue jeans leaning against industrial concrete',
    productId: 'archive-denim',
  },
  {
    id: 'frame-6',
    title: 'Milan Overcoat',
    caption: 'Field Utility Jacket',
    image:
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=85',
    alt: 'Editorial coat look captured in a historic stone plaza',
    productId: 'field-utility-parka',
  },
];

export const POLICY_COPY: Record<
  'privacy' | 'shipping' | 'terms' | 'story' | 'contact-info',
  { title: string; paragraphs: string[] }
> = {
  privacy: {
    title: 'Privacy Policy',
    paragraphs: [
      'FUNKVIBES collects only the contact, shipping, and order details required to fulfill your purchase and answer support requests.',
      'We do not sell personal customer information. Placeholder notice: replace this summary with your final legal policy text before launching payments.',
    ],
  },
  shipping: {
    title: 'Shipping Policy',
    paragraphs: [
      'Orders ship across India and worldwide. Prepaid orders receive an extra 10% savings applied at checkout.',
      'Placeholder notice: insert your final courier partners, dispatch windows, and international duty rules before going live.',
    ],
  },
  terms: {
    title: 'Terms of Service',
    paragraphs: [
      'Prices listed on this storefront appear in Indian Rupees (Rs.). Product photography shown here uses sample internet assets for preview.',
      'Placeholder notice: publish your full legal terms of service, governing law, and cancellation windows prior to production.',
    ],
  },
  story: {
    title: 'Our Story',
    paragraphs: [
      'FUNKVIBES is an Indian streetwear label built around the tagline WEAR YOUR VIBE: bold silhouettes, uppercase graphic clarity, and everyday comfort.',
      'Every drop pairs heavyweight apparel with small-batch accessories from the Jewels 001 line.',
    ],
  },
  'contact-info': {
    title: 'Contact Information',
    paragraphs: [
      'Email: customer@funkvibes.com',
      'Instagram: @funkvibes (update with your exact studio address and business hours before launch).',
    ],
  },
};
