export type Lang = 'hu' | 'en';

export type SocialPlatform = 'facebook' | 'instagram' | 'tiktok' | 'youtube';

export type ProductLineId = 'classic' | 'everyday' | 'excellence';

export type PageBlockId =
  | 'hero'
  | 'products'
  | 'video'
  | 'social'
  | 'editorial'
  | 'strip'
  | 'footer';

export type EditorSectionId =
  | 'theme'
  | 'header'
  | 'hero'
  | 'products'
  | 'video'
  | 'social'
  | 'editorial'
  | 'strip'
  | 'pages'
  | 'footer';

export type ModalState =
  | { type: 'none' }
  | { type: 'about' }
  | { type: 'promotions' }
  | { type: 'contact' }
  | { type: 'legal'; key: 'privacy' | 'legal' | 'terms' }
  | { type: 'video' }
  | { type: 'article'; id: string }
  | { type: 'social'; index: number; source: 'grid' | 'strip' };

export interface ProductItem {
  id: string;
  name: string;
  variant: string;
  description: string;
  packInfo: string;
  image: string;
}

export interface ProductLine {
  id: ProductLineId;
  name: string;
  logo: string;
  tagline: string;
  description: string;
  items: ProductItem[];
}

export interface SocialPost {
  id: string;
  image: string;
  caption: string;
  date: string;
  url: string;
  platform: SocialPlatform;
  alt: string;
}

export interface EditorialArticle {
  id: string;
  category: 'magamra' | 'masokra';
  kicker: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  readTime: string;
  body: string[];
}

export interface StripItem {
  id: string;
  image: string;
  alt: string;
  caption: string;
  url: string;
  showInstagramBadge?: boolean;
}

export interface PromotionItem {
  id: string;
  title: string;
  period: string;
  summary: string;
  image: string;
  ctaLabel: string;
}

export interface BrandTheme {
  accent: string;
  navy: string;
  dark: string;
}

export interface SocialLinks {
  facebook: string;
  instagram: string;
  tiktok: string;
  youtube: string;
  vajdaUrl: string;
}

export interface LocalizedContent {
  nav: {
    about: string;
    products: string;
    careSelf: string;
    careOthers: string;
    promotions: string;
    footerAbout: string;
    footerProducts: string;
    footerCare: string;
    footerPromotions: string;
  };
  hero: {
    headlineLine1: string;
    headlineLine2: string;
    subtitle: string;
    ctaLabel: string;
    image: string;
    imageAlt: string;
  };
  productLines: ProductLine[];
  video: {
    poster: string;
    posterAlt: string;
    title: string;
    subtitle: string;
    videoUrl: string;
    playAriaLabel: string;
    slides: Array<{ image: string; caption: string }>;
  };
  social: {
    tabs: Record<SocialPlatform, string>;
    posts: SocialPost[];
  };
  editorial: {
    headingLeft: string;
    headingRight: string;
    articles: EditorialArticle[];
  };
  strip: StripItem[];
  about: {
    title: string;
    lead: string;
    paragraphs: string[];
    image: string;
    highlights: Array<{ value: string; label: string }>;
  };
  promotions: {
    title: string;
    lead: string;
    items: PromotionItem[];
  };
  contact: {
    title: string;
    lead: string;
    email: string;
    phone: string;
    address: string;
    hours: string;
  };
  legal: {
    privacy: { title: string; body: string[] };
    legal: { title: string; body: string[] };
    terms: { title: string; body: string[] };
  };
  footer: {
    brand: string;
    copyright: string;
    linkContact: string;
    linkPrivacy: string;
    linkLegal: string;
    linkTerms: string;
  };
}

export interface SiteContent {
  hiddenBlocks: PageBlockId[];
  theme: BrandTheme;
  socialLinks: SocialLinks;
  hu: LocalizedContent;
  en: LocalizedContent;
}
