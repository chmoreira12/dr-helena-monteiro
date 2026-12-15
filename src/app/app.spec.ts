import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { lawyer, visibleSections } from './data/lawyer';

describe('Legal portfolio', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
  });
  async function render() {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    return { fixture, element: fixture.nativeElement as HTMLElement };
  }
  it('creates the application', () => {
    expect(TestBed.createComponent(App).componentInstance).toBeTruthy();
  });
  it('renders a single professional heading', async () => {
    const { element } = await render();
    expect(element.querySelectorAll('h1').length).toBe(1);
    expect(element.querySelector('h1')?.textContent).toContain(lawyer.identity.name);
  });
  it('identifies the fictional profile and activates only the owner portfolio contact', async () => {
    const { element } = await render();
    expect(element.querySelector('.footer-note')?.textContent).toContain('Portfólio Profissional - ' + lawyer.identity.name);
    expect(element.querySelector('.fiction-note')?.textContent).toContain('Perfil fictício');
    expect(element.querySelector('#contato')?.textContent).not.toContain(lawyer.portfolioWhatsapp!);
    expect(element.querySelector('#contato')?.textContent).toContain('WhatsApp do portfólio');
    const external = Array.from(element.querySelectorAll('a[href]')).map(anchor => anchor.getAttribute('href')!).filter(href => !href.startsWith('#'));
    expect(external.length).toBe(1);
    const url = new URL(external[0]);
    expect(url.origin).toBe('https://wa.me');
    expect(url.pathname).toBe('/' + lawyer.portfolioWhatsapp!.replace(/\D/g, ''));
    expect(url.searchParams.get('text')).toContain('modelo de site');
    expect(Object.values(lawyer.contact).every(value => value === null)).toBe(true);
    expect(lawyer.identity.registration).toBe('');
    expect(lawyer.demo).toBe(true);
  });
  it('renders the configured professional biography', async () => {
    const { element } = await render();
    const about = lawyer.sections.find(section => section.id === 'sobre')!;
    expect(Array.from(element.querySelectorAll('#sobre .module-body p'), p => p.textContent?.trim())).toEqual(about.paragraphs);
  });
  it('renders all active sections in their configured order', async () => {
    const { element } = await render();
    expect(Array.from(element.querySelectorAll('.module'), node => node.id)).toEqual(visibleSections(lawyer.sections).map(section => section.id));
    expect(element.querySelector('#diferenciais')).toBeNull();
  });
  it('automatically filters disabled sections, cards and duplicate IDs', () => {
    const source = lawyer.sections.find(section => section.id === 'atuacao')!;
    const copy = { ...source, items: [{...source.items[0], enabled: false}, ...source.items.slice(1)] };
    const result = visibleSections([copy, copy, {...copy, id: 'disabled', enabled: false}, {...copy, id: 'empty', items: []}]);
    expect(result.length).toBe(1);
    expect(result[0].items.length).toBe(3);
  });
  it('accepts an additional card section without template changes', () => {
    const source = lawyer.sections[0];
    const result = visibleSections([...lawyer.sections, {...source, id: 'artigos', label: 'Artigos'}]);
    expect(result.at(-1)?.id).toBe('artigos');
  });
  it('renders optional details using native keyboard and touch compatible controls', async () => {
    const { element } = await render();
    const details = element.querySelector<HTMLDetailsElement>('#atuacao details')!;
    expect(details.open).toBe(false);
    details.open = true;
    expect(details.querySelector('.card-detail')?.textContent?.trim()).toBeTruthy();
  });
  it('has a target for every internal navigation link', async () => {
    const { element } = await render();
    for (const anchor of element.querySelectorAll('a[href^="#"]')) expect(element.querySelector(anchor.getAttribute('href')!)).not.toBeNull();
  });
  it('toggles mobile navigation and closes it on selection', async () => {
    const { fixture, element } = await render();
    const toggle = element.querySelector<HTMLButtonElement>('.menu-toggle')!;
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    toggle.click(); fixture.detectChanges();
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    element.querySelector<HTMLAnchorElement>('#main-navigation a[href="#sobre"]')!.click();
    fixture.detectChanges();
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
  });
  it('renders the configured hero and gracefully handles image failure', async () => {
    const { fixture, element } = await render();
    const img = element.querySelector<HTMLImageElement>('.hero-media img')!;
    expect(img.getAttribute('src')).toBe(lawyer.images.hero);
    img.dispatchEvent(new Event('error')); fixture.detectChanges();
    expect(element.querySelector('.hero-media img')).toBeNull();
    expect(element.querySelector('h1')).not.toBeNull();
  });
});
