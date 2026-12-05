/* Shapes of the site content in data/nexus.json. data/index.ts checks the JSON against these at compile time. */

export interface ImageAsset {
  src: string;
  alt: string;
}

export interface LinkItem {
  id: string;
  label: string;
  href: string;
}

export type NavItem = LinkItem;

export interface Cta {
  label: string;
  href: string;
}

/** Icon names are strings in JSON; components map them to icons and skip unknown names. */
export interface SocialLink extends LinkItem {
  icon: string;
}

export interface TextItem {
  id: string;
  title: string;
  description: string;
}

export interface Stat {
  id: string;
  value: number;
  suffix: string;
  label: string;
}

/** Most sections share a badge and a two-part title, the second part drawn in the accent colour. */
export interface SectionHeading {
  badge: string;
  titlePrefix: string;
  titleHighlight: string;
}

/* ---------- sections ---------- */

export interface BrandData {
  name: string;
  tagline: string;
  href: string;
  siteTitle: string;
  siteDescription: string;
}

export interface HeaderData {
  navItems: NavItem[];
}

export interface HeroData {
  badge: string;
  titlePrefix: string;
  titleHighlight: string;
  bgImage: string;
  uptimeCard: { label: string; value: string; bars: number[] };
  statusCard: { title: string; subtitle: string };
  brands: string[];
}

export interface AboutData extends SectionHeading {
  titleSecondLine: string;
  /** Exactly four photos, in collage order: top-left, top-right, bottom-left, bottom-right. */
  images: ImageAsset[];
  hireBadge: Cta;
  checklist: string[];
  stats: Stat[];
}

export interface ServiceItem {
  id: string;
  /** A lucide icon name listed in app/components/icons.ts, for example "Cloud". */
  icon: string;
  title: string;
  description: string;
  image: ImageAsset;
  href: string;
}

export interface ServicesData extends SectionHeading {
  description: string;
  items: ServiceItem[];
}

export interface IconTextItem extends TextItem {
  /** A lucide icon name listed in app/components/icons.ts. */
  icon: string;
}

export interface WhyChooseData extends SectionHeading {
  description: string;
  cta: Cta;
  features: IconTextItem[];
  image: ImageAsset;
  skillsTitle: string;
  /** Percent scores, 0 to 100. */
  skills: { id: string; label: string; value: number }[];
  experience: { value: string; label: string };
}

export interface ProcessData extends SectionHeading {
  steps: TextItem[];
}

export interface GalleryItem {
  id: string;
  image: string;
  title: string;
  category: string;
  /** Spans two rows in the "All" view on desktop. */
  tall: boolean;
}

export interface GalleryData extends SectionHeading {
  /** Filter tabs. "All" shows every item; the others match GalleryItem.category. */
  categories: string[];
  items: GalleryItem[];
}

export interface TestimonialStory {
  id: string;
  image: string;
  metric: string;
  quote: string;
  name: string;
  company: string;
}

export interface TestimonialData extends SectionHeading {
  /** Time each story stays on screen before the carousel moves on. */
  autoplayMs: number;
  stories: TestimonialStory[];
}

export interface CtaData {
  title: string;
  description: string;
  button: Cta;
}

export interface ContactInfo {
  id: string;
  /** A lucide icon name listed in app/components/icons.ts, for example "Phone". */
  icon: string;
  label: string;
  value: string;
  href?: string;
}

export interface ContactForm {
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  companyLabel: string;
  companyPlaceholder: string;
  serviceLabel: string;
  servicePlaceholder: string;
  serviceOptions: string[];
  messageLabel: string;
  messagePlaceholder: string;
  submitLabel: string;
  successMessage: string;
}

export interface ContactData extends SectionHeading {
  description: string;
  info: ContactInfo[];
  form: ContactForm;
}

export interface FooterData {
  description: string;
  columns: { id: string; title: string; links: LinkItem[] }[];
  copyright: string;
  poweredBy: Cta;
  /** icon is one of: FaLinkedinIn, FaXTwitter, FaInstagram, FaFacebookF. */
  socials: SocialLink[];
}

export interface SiteData {
  brand: BrandData;
  header: HeaderData;
  hero: HeroData;
  about: AboutData;
  services: ServicesData;
  whyChoose: WhyChooseData;
  process: ProcessData;
  gallery: GalleryData;
  testimonial: TestimonialData;
  cta: CtaData;
  contact: ContactData;
  footer: FooterData;
}
