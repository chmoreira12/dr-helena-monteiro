import { Component, signal } from '@angular/core';
import { lawyer, visibleSections } from './data/lawyer';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  host: { '(document:keydown.escape)': 'closeMenu()' },
})
export class App {
  protected readonly lawyer = lawyer;
  protected readonly menuOpen = signal(false);
  protected readonly heroUnavailable = signal(false);
  protected readonly sections = visibleSections(lawyer.sections);
  protected readonly nav = [{ id: 'inicio', label: 'Início' }, ...this.sections.map(({id, label}) => ({id, label}))];
  protected readonly contactSection = this.sections.find(section => section.kind === 'contact');
  protected readonly firstSection = this.sections.find(section => section.kind !== 'contact');
  protected readonly whatsappHref = this.contactLink('whatsapp');
  protected readonly portfolioWhatsappHref = this.portfolioLink();
  protected readonly phoneHref = this.contactLink('phone');
  protected readonly emailHref = this.contactLink('email');
  protected readonly instagramHref = this.socialLink(lawyer.contact.instagram, 'instagram.com');
  protected readonly linkedinHref = this.socialLink(lawyer.contact.linkedin, 'linkedin.com');

  protected toggleMenu(): void { this.menuOpen.update(value => !value); }
  protected closeMenu(): void { this.menuOpen.set(false); }

  private portfolioLink(): string | null {
    if (!lawyer.demo || !lawyer.portfolioWhatsapp) return null;
    const digits = lawyer.portfolioWhatsapp.replace(/\D/g, '');
    if (!/^\d{10,15}$/.test(digits)) return null;
    return 'https://wa.me/' + digits + '?text=' + encodeURIComponent('Olá! Gostaria de saber mais sobre este modelo de site.');
  }

  private contactLink(kind: 'whatsapp' | 'phone' | 'email'): string | null {
    const value = lawyer.contact[kind];
    if (lawyer.demo || !value) return null;
    if (kind === 'email') return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? 'mailto:' + value : null;
    const digits = value.replace(/\D/g, '');
    if (!/^\d{10,15}$/.test(digits)) return null;
    return kind === 'whatsapp' ? 'https://wa.me/' + digits : 'tel:+' + digits;
  }
  private socialLink(value: string | null, domain: string): string | null {
    if (lawyer.demo || !value) return null;
    try {
      const url = new URL(value);
      return url.protocol === 'https:' && (url.hostname === domain || url.hostname.endsWith('.' + domain)) ? url.href : null;
    } catch { return null; }
  }
}
