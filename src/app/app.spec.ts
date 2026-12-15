import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { lawyer } from './data/lawyer';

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

  it('renders the configured professional name', async () => {
    const { element } = await render();
    expect(element.querySelectorAll('h1').length).toBe(1);
    expect(element.querySelector('h1')?.textContent).toContain(lawyer.identity.name);
  });

  it('identifies the fictitious demonstration and only uses internal links', async () => {
    const { element } = await render();
    expect(element.querySelector('.demo')?.textContent).toContain('personagem fictícia');
    for (const anchor of element.querySelectorAll('a[href]')) {
      expect(anchor.getAttribute('href')).toMatch(/^#/);
    }
  });

  it('keeps demonstration contacts unset', () => {
    expect(lawyer.demo).toBe(true);
    expect(Object.values(lawyer.contact).every(value => value === null)).toBe(true);
    expect(lawyer.seo.canonical).toBeNull();
  });

  it('renders all approved practice areas', async () => {
    const { element } = await render();
    expect(Array.from(element.querySelectorAll('.practice-card h3'), h => h.textContent?.trim())).toEqual(lawyer.practiceAreas.map(area => area.title));
    expect(lawyer.practiceAreas.length).toBe(4);
  });

  it('has a target for every internal navigation link', async () => {
    const { element } = await render();
    for (const anchor of element.querySelectorAll('a[href^="#"]')) {
      const target = anchor.getAttribute('href')!;
      expect(element.querySelector(target)).not.toBeNull();
    }
  });

  it('toggles the mobile navigation and closes it after selection', async () => {
    const { fixture, element } = await render();
    const toggle = element.querySelector<HTMLButtonElement>('.menu-toggle')!;
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    toggle.click();
    fixture.detectChanges();
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    element.querySelector<HTMLAnchorElement>('#main-navigation a[href="#sobre"]')!.click();
    fixture.detectChanges();
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
  });

  it('renders the configured hero and gracefully hides a missing image', async () => {
    const { fixture, element } = await render();
    const img = element.querySelector<HTMLImageElement>('.hero-media img')!;
    expect(img.getAttribute('src')).toBe(lawyer.images.hero);
    img.dispatchEvent(new Event('error'));
    fixture.detectChanges();
    expect(element.querySelector('.hero-media img')).toBeNull();
    expect(element.querySelector('h1')).not.toBeNull();
  });
});
