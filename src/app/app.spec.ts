import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { Home } from './home';

describe('home page', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
  });

  describe('theme selection', () => {
    let media: EventTarget & { matches: boolean };

    beforeEach(() => {
      localStorage.removeItem('theme-preference');
      media = Object.assign(new EventTarget(), { matches: true });
      vi.stubGlobal('matchMedia', vi.fn(() => media));
    });

    afterEach(() => {
      localStorage.removeItem('theme-preference');
      document.documentElement.classList.remove('app-dark');
      vi.unstubAllGlobals();
    });

    it('follows changes to the system preference by default', () => {
      const fixture = TestBed.createComponent(Home);
      fixture.detectChanges();
      const select = fixture.nativeElement.querySelector('select') as HTMLSelectElement;

      expect(select.value).toBe('system');
      expect(document.documentElement.classList.contains('app-dark')).toBe(true);

      media.matches = false;
      media.dispatchEvent(new Event('change'));
      expect(document.documentElement.classList.contains('app-dark')).toBe(false);
    });

    it('persists an override and returns to following the system', () => {
      const fixture = TestBed.createComponent(Home);
      fixture.detectChanges();
      let select = fixture.nativeElement.querySelector('select') as HTMLSelectElement;
      select.value = 'light';
      select.dispatchEvent(new Event('change'));

      expect(localStorage.getItem('theme-preference')).toBe('light');
      expect(document.documentElement.classList.contains('app-dark')).toBe(false);
      media.dispatchEvent(new Event('change'));
      expect(document.documentElement.classList.contains('app-dark')).toBe(false);

      fixture.destroy();
      const reloaded = TestBed.createComponent(Home);
      reloaded.detectChanges();
      select = reloaded.nativeElement.querySelector('select') as HTMLSelectElement;
      expect(select.value).toBe('light');
      select.value = 'dark';
      select.dispatchEvent(new Event('change'));
      expect(localStorage.getItem('theme-preference')).toBe('dark');
      expect(document.documentElement.classList.contains('app-dark')).toBe(true);

      select.value = 'system';
      select.dispatchEvent(new Event('change'));
      expect(localStorage.getItem('theme-preference')).toBeNull();
      media.matches = false;
      media.dispatchEvent(new Event('change'));
      expect(document.documentElement.classList.contains('app-dark')).toBe(false);
    });
  });

  it('renders the product links in the requested order at the root URL', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/', Home);
    const links = Array.from(harness.routeNativeElement!.querySelectorAll<HTMLAnchorElement>('.product-card'));

    expect(links.map((link) => [link.querySelector('h3')?.textContent, link.href])).toEqual([
      ['Engineering Atlas', 'https://engineering-atlas.rogers-soft-tech.com/coming-soon'],
      ['My Money', 'https://my-money.rogers-soft-tech.com/'],
      ['MassLottery', 'https://mass-lottery.rogers-soft-tech.com/'],
      ['Workstation Provisioning', undefined],
    ]);
  });

  it('displays product categories, descriptions, and technologies', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/', Home);
    const cards = Array.from(harness.routeNativeElement!.querySelectorAll<HTMLElement>('.product-card'));

    expect(cards.map((card) => ({
      category: card.querySelector('.product-category')?.textContent?.trim(),
      description: card.querySelector('.product-description')?.textContent?.trim(),
      technologies: card.querySelector('h3.product-technologies')?.textContent?.trim(),
      callToAction: card.querySelector('.product-cta')?.textContent?.trim(),
    }))).toEqual([
      {
        category: 'Engineering Education',
        description:
          'Practical software engineering education, hands-on assignments, system design, and professional development.',
        technologies: 'TypeScript and C#',
        callToAction: 'Explore Engineering Atlas →',
      },
      {
        category: 'Personal Finance',
        description: 'A clear, private view of your income, bills, and pay dates, planned month by month.',
        technologies: 'TypeScript and C#',
        callToAction: 'Explore My Money →',
      },
      {
        category: 'Recreational Application',
        description: 'An independent recreational application for Massachusetts Lottery random number generation.',
        technologies: 'Python and Flask',
        callToAction: 'Explore MassLottery →',
      },
      {
        category: 'Developer Tooling',
        description:
          'Repeatable, configuration-driven setup of Windows 11 engineering workstations: IDEs, SDKs, WSL, Docker services, and AI tools, with verification and restart recovery.',
        technologies: 'PowerShell and Docker',
        callToAction: undefined,
      },
    ]);
  });

  it('separates the primary product from Labs and displays the status and disclaimer', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/', Home);
    const page = harness.routeNativeElement!;
    const products = page.querySelector<HTMLElement>('#products-applications')!;
    const labs = page.querySelector<HTMLElement>('#labs')!;

    expect(products.querySelectorAll('.product-card').length).toBe(2);
    expect(products.querySelector('h3')?.textContent?.trim()).toBe('Engineering Atlas');
    expect(products.querySelector('.product-status')?.textContent?.trim()).toBe('Coming Soon');
    expect(products.querySelector('.product-disclaimer')).toBeNull();
    expect(labs.querySelector('h2')?.textContent?.trim()).toBe('Rogers Soft Tech Labs');
    expect(labs.querySelector('.section-heading > p')?.textContent?.trim()).toBe(
      'A space for experimentation, creative engineering, and recreational software projects.',
    );
    expect(labs.querySelectorAll('.product-card').length).toBe(2);
    const unlinked = labs.querySelectorAll<HTMLElement>('.product-card')[1];
    expect(unlinked.tagName).toBe('ARTICLE');
    expect(unlinked.querySelector('a, .arrow, .product-cta')).toBeNull();
    expect(labs.querySelector('h3')?.textContent?.trim()).toBe('MassLottery');
    expect(labs.querySelector('.product-disclaimer')?.textContent?.trim()).toBe(
      'For entertainment purposes only. This application is not affiliated with the Massachusetts State Lottery and does not improve the odds of winning.',
    );
  });

  it('shows each product emblem on its matching product card', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/', Home);
    const cards = Array.from(harness.routeNativeElement!.querySelectorAll<HTMLElement>('.product-card'));

    expect(cards.map((card) => {
      const image = card.querySelector<HTMLImageElement>('.product-image');
      return [image?.getAttribute('src'), image?.alt];
    })).toEqual([
      ['/engineering-atlas-logo.png', 'Engineering Atlas education badge'],
      [undefined, undefined],
      ['/mass-lottery-emblem.png', 'Mass Lottery logo with lottery balls'],
      [undefined, undefined],
    ]);
  });

  it('displays the business messaging and navigation calls to action', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/', Home);
    const page = harness.routeNativeElement!;

    expect(page.querySelector('h1')?.textContent?.trim()).toBe('Learn. Design. Build.');
    expect(page.querySelector('.hero-subtitle')?.textContent?.trim()).toBe('Software Engineering & Education');
    expect(page.querySelector('.intro')?.textContent?.trim()).toBe(
      'Advance your engineering skills through practical education, reusable software solutions, and innovative applications built for real-world challenges.',
    );
    expect(page.querySelector('.hero-actions a')?.getAttribute('href')).toBe(
      'https://engineering-atlas.rogers-soft-tech.com/coming-soon',
    );
    expect(page.querySelector('.secondary-link')?.getAttribute('href')).toBe('/#products-applications');
    expect(page.querySelector('.products')?.id).toBe('products-applications');
    expect(page.querySelector('.header-link')?.getAttribute('href')).toBe('/#products-applications');
    expect(page.querySelector('.header-nav a[href="/#labs"]')?.textContent).toContain('Labs');
  });

  it('redirects /home to the root URL', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/home', Home);

    expect(TestBed.inject(Router).url).toBe('/');
  });

  it('displays the education badge', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/', Home);
    const badge = harness.routeNativeElement!.querySelector<HTMLImageElement>('.hero-art');

    expect(badge?.getAttribute('src')).toBe('/rogers-soft-tech-logo.png');
    expect(badge?.alt).toBe('Rogers SoftTech circular logo');
  });

  it('links to and displays the founder’s professional background', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/', Home);
    const page = harness.routeNativeElement!;
    const about = page.querySelector<HTMLElement>('#about')!;

    expect(page.querySelector('.header-nav a[href="/#about"]')).not.toBeNull();
    expect(about.querySelector('h2')?.textContent).toContain('Joseph W. Rogers');
    expect(about.querySelector('img')?.getAttribute('src')).toBe('/github-profile.jpg');
    expect(about.querySelector('img')?.getAttribute('alt')).toBe('Joseph W. Rogers');
    expect(about.querySelector('a[href="https://www.linkedin.com/in/joseph-w-rogers/"]')).not.toBeNull();
    expect(about.textContent).toContain('Principal Software Engineer');
    expect(about.querySelector('.about-highlights')?.textContent).toContain('~1.6M');
    expect(about.textContent).toContain('I designed the Azure migration of our existing feature flag platform');
    expect(about.textContent).toContain('about 1.6 million requests per day as measured in Dynatrace');
    expect(about.textContent).toContain('I also refactored our existing C#/.NET SMTP relay');
    expect(about.textContent).toContain('UK Ministry of Defence');
    expect(about.textContent).toContain('Application Insights');
    expect(about.textContent).toContain('Established December 2026');
    expect(about.querySelector('a[href="https://engineering-atlas.rogers-soft-tech.com/preview/lesson"]')?.textContent).toContain('Big O');
  });
});
