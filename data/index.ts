import nexusData from "./nexus.json";
import type { SiteData } from "@/types/nexus";

export type * from "@/types/nexus";
export type RawNexusData = typeof nexusData;

const sec = nexusData.NexusITSolutions.sections;

/** Every section's content. Typed as SiteData, so a missing or mistyped field in nexus.json fails the build. */
export const site: SiteData = {
  brand: sec.Brand.variants.NexusBrand1,
  header: sec.Header.variants.NexusHeader1,
  hero: sec.Hero.variants.NexusHero1,
  about: sec.AboutSection.variants.NexusAbout1,
  services: sec.Services.variants.NexusServices1,
  whyChoose: sec.WhyChoose.variants.NexusWhyChoose1,
  process: sec.Process.variants.NexusProcess1,
  gallery: sec.Gallery.variants.NexusGallery1,
  testimonial: sec.Testimonial.variants.NexusTestimonial1,
  cta: sec.CtaSection.variants.NexusCta1,
  contact: sec.Contact.variants.NexusContact1,
  footer: sec.Footer.variants.NexusFooter1,
};

export default nexusData;
