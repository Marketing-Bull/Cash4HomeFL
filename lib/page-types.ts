export type FormDefaults = {
  address?: string;
  phone?: string;
  email?: string;
};

export type StatItem = {
  label: string;
  value: string;
};

export type StepItem = {
  title: string;
  description: string;
};

export type ComparisonRow = {
  label: string;
  traditional: string;
  cash: string;
};

export type LinkItem = {
  label: string;
  href: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type LocalSection = {
  heading: string;
  paragraphs: string[];
};

export type PageTemplateProps = {
  /** When set, shows an "information only" disclaimer about this topic (laws, auctions, licenses). */
  disclaimerTopic?: string;
  /** Site path used to pick this page's photos (lib/page-images.ts). */
  imagePath?: string;
  eyebrow?: string;
  title: string;
  lead: string;
  /** <meta name="description"> text (110-160 chars). Falls back to `lead` when omitted. */
  metaDescription?: string;
  /** <title> override when the on-page H1 `title` is too long for a search result. */
  metaTitle?: string;
  trust?: string[];
  stats?: StatItem[];
  steps?: StepItem[];
  bullets?: string[];
  comparison?: ComparisonRow[];
  areas?: string[];
  nearbyLinks?: LinkItem[];
  /** Full crawlable link list rendered as a directory section (hub pages). */
  directory?: { eyebrow: string; title: string; links: LinkItem[] };
  faq?: FaqItem[];
  /** Page-specific sections written for one location (city rewrites). Rendered after the hero. */
  localSections?: LocalSection[];
  /** Public sources the local sections rely on, listed under them. */
  sources?: LinkItem[];
  ctaLabel?: string;
  finalCtaTitle?: string;
  finalCtaLead?: string;
  contactHref?: string;
  formDefaults?: FormDefaults;
  breadcrumbs?: LinkItem[];
  /** Site-relative path; when set, the page also emits Article JSON-LD (Ahrefs classes these pages as articles). */
  articlePath?: string;
  /** When set, the page emits Service JSON-LD for the cash-buying service in this area (see lib/schema.ts). */
  service?: {
    path: string;
    name: string;
    description: string;
    areaServed: Record<string, unknown> | Record<string, unknown>[];
  };
};

export type ArticleTemplateProps = {
  /** When set, shows an "information only" disclaimer about this topic. */
  disclaimerTopic?: string;
  eyebrow?: string;
  title: string;
  description: string;
  /** <meta name="description"> text (110-160 chars). Falls back to `description` when omitted. */
  metaDescription?: string;
  paragraphs: string[];
  bullets?: string[];
  relatedLinks?: LinkItem[];
  ctaLabel?: string;
  ctaHref?: string;
};
