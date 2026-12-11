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
  /** Optional closing sentence with one in-text link, e.g. to a related site. */
  linkLine?: { before: string; label: string; href: string; after?: string };
};

/** One thing an owner can check before selling, with the official office that answers it. */
export type ChecklistItem = {
  title: string;
  body: string;
  href: string;
  linkLabel: string;
};

/** A sourced number shown in the "by the numbers" block of a local page. */
export type KeyFact = {
  value: string;
  label: string;
  source: string;
};

/** A dated step on an owner's calendar (taxes, sales), shown as a short timeline. */
export type DateItem = {
  when: string;
  what: string;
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
  /** Contact page: show compact tap-to-call, text and email links in the hero instead of stat cards. */
  heroContact?: boolean;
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
  /**
   * Rewritten local pages: a lean hero (heading, one promise, the form) and only the sections
   * that carry local information. Generic blocks (trust bar, stat cards in the hero, bullets,
   * comparison, area pills, social-proof split) are left out.
   */
  compact?: boolean;
  /** Place name used in local headings ("Broward County", "West Palm Beach"). */
  placeName?: string;
  checklist?: ChecklistItem[];
  keyFacts?: KeyFact[];
  /** Short note under the key facts (how a number was worked out). */
  keyFactsNote?: string;
  dates?: DateItem[];
  datesTitle?: string;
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
