import content from './lawyer.json';

export interface SectionItem {
  title: string;
  description: string;
  icon: string;
  detail?: string;
  enabled?: boolean;
}
export interface PortfolioSection {
  id: string;
  label: string;
  title: string;
  intro: string;
  paragraphs?: string[];
  kind: string;
  enabled: boolean;
  items: SectionItem[];
}
export interface Lawyer {
  demo: boolean;
  portfolioWhatsapp: string | null;
  identity: { monogram: string; name: string; subtitle: string; registration: string; location: string };
  hero: { eyebrow: string; description: string };
  sections: PortfolioSection[];
  contact: { phone: string | null; whatsapp: string | null; email: string | null; address: string | null; instagram: string | null; linkedin: string | null };
  images: { hero: string | null; about: string | null; logo: string | null; heroAlt: string; heroWidth: number; heroHeight: number };
  seo: { title: string; description: string; canonical: string | null };
}
export const lawyer: Lawyer = content;

// One source of truth for both navigation and page sections.
export function visibleSections(sections: readonly PortfolioSection[]): PortfolioSection[] {
  const seen = new Set(['inicio', 'conteudo', 'main-navigation', 'hero-title']);
  return sections.flatMap(section => {
    if (!section.enabled || !/^[a-z][a-z0-9-]*$/.test(section.id) || seen.has(section.id) ||
      !['cards', 'about', 'contact'].includes(section.kind)) return [];
    const items = section.items.filter(item => item.enabled !== false);
    if (section.kind === 'cards' && !items.length) return [];
    seen.add(section.id);
    return [{ ...section, items }];
  });
}
