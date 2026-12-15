import { Component, signal } from '@angular/core';
import { lawyer } from './data/lawyer';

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
  protected readonly nav = [
    { id: 'inicio', label: 'Início' },
    { id: 'sobre', label: 'Sobre' },
    { id: 'atuacao', label: 'Áreas de atuação' },
    { id: 'trajetoria', label: 'Trajetória' },
    { id: 'contato', label: 'Contato' },
  ];
  protected readonly valueIcons = ['person', 'scale', 'chat', 'shield'];
  protected readonly careerIcons = ['graduation', 'layers', 'book', 'briefcase'];

  protected readonly whatsappHref = this.contactLink('whatsapp');
  protected readonly phoneHref = this.contactLink('phone');
  protected readonly emailHref = this.contactLink('email');
  protected readonly instagramHref = this.socialLink(lawyer.contact.instagram, 'instagram.com');
  protected readonly linkedinHref = this.socialLink(lawyer.contact.linkedin, 'linkedin.com');

  protected toggleMenu(): void { this.menuOpen.update(value => !value); }
  protected closeMenu(): void { this.menuOpen.set(false); }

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
