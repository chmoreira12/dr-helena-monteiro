import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { lawyer } from './data/lawyer';

describe('Legal portfolio foundation', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
  });

  it('creates the application', () => {
    expect(TestBed.createComponent(App).componentInstance).toBeTruthy();
  });

  it('renders the configured professional name', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('h1')?.textContent).toContain(lawyer.identity.name);
  });

  it('identifies the fictitious demonstration', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('.demo')?.textContent).toContain('personagem fictícia');
    expect(element.querySelectorAll('a[href]').length).toBe(0);
  });

  it('keeps demonstration contacts unset', () => {
    expect(lawyer.demo).toBe(true);
    expect(Object.values(lawyer.contact).every(value => value === null)).toBe(true);
    expect(lawyer.seo.canonical).toBeNull();
  });

  it('includes the four approved practice areas', () => {
    expect(lawyer.practiceAreas.map(area => area.title)).toEqual([
      'Direito de Família', 'Direito Civil', 'Direito Contratual', 'Direito Empresarial',
    ]);
  });
});
