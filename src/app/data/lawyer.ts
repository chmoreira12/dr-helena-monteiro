import content from './lawyer.json';

interface SectionItem {
  title: string;
  description: string;
}

export interface Lawyer {
  demo: boolean;
  identity: { monogram: string; name: string; subtitle: string; registration: string; location: string };
  hero: { eyebrow: string; description: string };
  about: { title: string; paragraphs: string[] };
  practiceAreas: (SectionItem & { icon: string })[];
  values: SectionItem[];
  career: SectionItem[];
  contact: { phone: string | null; whatsapp: string | null; email: string | null; address: string | null; instagram: string | null; linkedin: string | null };
  images: { hero: string | null; about: string | null; logo: string | null };
  seo: { title: string; description: string; canonical: string | null };
}

export const lawyer: Lawyer = content;
