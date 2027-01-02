import { provideLocationMocks } from '@angular/common/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { Analytics, CONSENT_KEY, MEASUREMENT_ID } from './analytics';
import { App } from './app';
import { routes } from './app.routes';
import { DevFlightDeckPage } from './devflightdeck-page';
import { Home } from './home';
import { PageMetadata, SITE_ORIGIN } from './page-metadata';
import { SiteFooter } from './site-footer';
import { SiteHeader } from './site-header';
import { RigWrenchGuide } from './rigwrench-guide';
import { RigWrenchPage } from './rigwrench-page';

const ATLAS = 'https://runbook-atlas.rogers-soft-tech.com';
const texts = (root: Element, selector: string) =>
  [...root.querySelectorAll(selector)].map((el) => el.textContent?.replace(/\s+/g, ' ').trim());

beforeEach(() => {
  localStorage.clear();
  TestBed.configureTestingModule({ providers: [provideRouter(routes), provideLocationMocks()] });
});

describe('theme selection', () => {
  let media: EventTarget & { matches: boolean };

  beforeEach(() => {
    media = Object.assign(new EventTarget(), { matches: true });
    vi.stubGlobal(
      'matchMedia',
      vi.fn(() => media),
    );
  });

  afterEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove('app-dark');
    vi.unstubAllGlobals();
  });

  const isDark = () => document.documentElement.classList.contains('app-dark');
  async function header() {
    const fixture = TestBed.createComponent(SiteHeader);
    await fixture.whenStable();
    return fixture.nativeElement.querySelector('select') as HTMLSelectElement;
  }
  function choose(select: HTMLSelectElement, value: string) {
    select.value = value;
    select.dispatchEvent(new Event('change'));
  }

  it('follows changes to the system preference by default', async () => {
    expect((await header()).value).toBe('system');
    expect(isDark()).toBe(true);
    media.matches = false;
    media.dispatchEvent(new Event('change'));
    expect(isDark()).toBe(false);
  });

  it('keeps an override, and returns to following the system', async () => {
    const select = await header();
    choose(select, 'light');
    expect(localStorage.getItem('theme-preference')).toBe('light');
    media.dispatchEvent(new Event('change'));
    expect(isDark()).toBe(false);

    TestBed.resetTestingModule();
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const reloaded = await header();
    expect(reloaded.value).toBe('light');
    choose(reloaded, 'dark');
    expect(isDark()).toBe(true);
    choose(reloaded, 'system');
    expect(localStorage.getItem('theme-preference')).toBeNull();
  });
});

describe('home page', () => {
  async function home(url = '/') {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(url, Home);
    return harness.routeNativeElement!;
  }

  it('leads with the company and its flagship product', async () => {
    const page = await home();
    expect(texts(page, 'h1')).toEqual(['Software Engineering & Education']);
    expect(texts(page, 'h2')[0]).toBe('Introducing RunbookAtlas');
    const [products, ...others] = page.querySelectorAll<HTMLAnchorElement>('.hero a');
    expect(products.getAttribute('href')).toBe('/#products-applications');
    expect(others).toEqual([]);
    const see = page.querySelector<HTMLAnchorElement>('.atlas a')!;
    expect(see.textContent).toContain('See RunbookAtlas');
    expect(see.href).toBe(`${ATLAS}/welcome`);
    expect(page.querySelector('#products-applications')).not.toBeNull();
  });

  it('uses only the new product name in text and image descriptions', async () => {
    const page = await home();
    const shared = [TestBed.createComponent(SiteHeader), TestBed.createComponent(SiteFooter)];
    await Promise.all(shared.map((fixture) => fixture.whenStable()));
    for (const root of [page, ...shared.map((fixture) => fixture.nativeElement as HTMLElement)]) {
      const alts = [...root.querySelectorAll('img')].map((image) => image.alt);
      expect([root.textContent, ...alts].join(' ')).not.toMatch(
        /Engineering\s+Atlas|Runbook\s+(&|and)\s+Reason/i,
      );
      expect(root.textContent).toContain('RunbookAtlas');
    }
  });

  it('never calls the product "2.0", and states a price or date nowhere', async () => {
    expect((await home()).textContent).not.toMatch(/2\.0|\$\d/);
  });

  it('keeps every other product, with its status, link and disclaimer', async () => {
    const page = await home();
    const cards = [...page.querySelectorAll<HTMLElement>('.product-card')];
    expect(
      cards.map((card) => [
        card.querySelector('h4')?.textContent,
        card.querySelector('.product-status')?.textContent,
        card.querySelector('a')?.href,
      ]),
    ).toEqual([
      ['My Money', 'Coming Soon', 'https://my-money.rogers-soft-tech.com/'],
      ['HestiaLink', 'In Development', undefined],
      ['DevFlightDeck', 'In Development', `${location.origin}/devflightdeck`],
      ['RigWrench', 'Release Candidate', `${location.origin}/rigwrench`],
      ['CareerVector', 'In Development', undefined],
      ['MassLottery', undefined, 'https://mass-lottery.rogers-soft-tech.com/'],
    ]);
    expect(page.querySelector('#labs .product-disclaimer')?.textContent).toContain(
      'not affiliated with the Massachusetts State Lottery',
    );
  });

  it('introduces the founder with the existing details', async () => {
    const about = (await home()).querySelector('#about')!;
    expect(about.textContent).toContain('since 2007');
    expect(texts(about, '.about-highlights strong')).toEqual(['~400', '~1.6M', '9+ years']);
    expect(about.querySelector('a[href*="linkedin.com"]')).not.toBeNull();
    expect(about.textContent).toContain('Staff Sergeant (E-5)');
    expect(about.textContent).not.toMatch(/\b(I|my|My)\b/);
    expect(about.querySelector('.mission')!.textContent).toContain('a veteran-owned business');
  });

  it('is also reached at /home', async () => {
    await home('/home');
    expect(TestBed.inject(Router).url).toBe('/');
  });

  it('passes campaign tags, and nothing else, on to RunbookAtlas', async () => {
    history.replaceState(null, '', '/?utm_source=linkedin&utm_campaign=engineering_gap&gclid=1');
    const footer = TestBed.createComponent(SiteFooter);
    await footer.whenStable();
    expect(footer.nativeElement.querySelector('nav a').href).toBe(
      `${ATLAS}/welcome?utm_source=linkedin&utm_campaign=engineering_gap`,
    );
    history.replaceState(null, '', '/');
  });
});

describe('DevFlightDeck page', () => {
  it('offers the demo but no download, and shows a picture of each main tool', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/devflightdeck', DevFlightDeckPage);
    const page = harness.routeNativeElement!;
    expect(texts(page, 'h1')).toEqual(['DevFlightDeck']);
    expect(page.querySelector('.status')?.textContent).toContain('In development');
    const links = [...page.querySelectorAll<HTMLAnchorElement>('.actions a')].map(
      (link) => link.href,
    );
    expect(links).toEqual([`${location.origin}/devflightdeck/demo/`]);
    expect(page.textContent).toContain('not available to download yet');
    const pictures = [...page.querySelectorAll<HTMLImageElement>('.example img')];
    expect(pictures).toHaveLength(6);
    expect(pictures.every((picture) => picture.alt && picture.height > 0)).toBe(true);
  });
});

describe('RigWrench page', () => {
  it('shows described screenshots in both themes and does not offer a download', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/rigwrench', RigWrenchPage);
    const page = harness.routeNativeElement!;
    expect(texts(page, 'h1')).toEqual(['RigWrench']);
    const shots = [...page.querySelectorAll<HTMLImageElement>('app-screenshot img')];
    expect(shots).toHaveLength(8);
    expect(shots.every((shot) => shot.alt.length > 0)).toBe(true);
    expect(page.textContent).toContain('not available to download yet');
    expect(page.querySelector('a[href$=".msi"], a[download]')).toBeNull();
  });
});

describe('RigWrench guide', () => {
  it('goes from the first screen to the last by selecting the highlighted part', async () => {
    vi.stubGlobal('matchMedia', () => ({ matches: false }));
    const fixture = TestBed.createComponent(RigWrenchGuide);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    const seen = new Set<string>();
    for (let spot; (spot = page.querySelector<HTMLElement>('.spot'));) {
      expect(spot.getAttribute('aria-label')).toBeTruthy();
      expect(spot.style.getPropertyValue('--phone-top')).toMatch(/%$/);
      seen.add(page.querySelector('img')!.src);
      spot.click();
      await fixture.whenStable();
    }
    expect(seen.size).toBe(8);
    expect(texts(page, '.count')).toEqual(['Step 9 of 9']);
    vi.unstubAllGlobals();
  });
});

describe('planned prices', () => {
  it.each([
    ['/devflightdeck', 'DevFlightDeck', ['$0', '$39', '$49 a year']],
    ['/rigwrench', 'RigWrench', ['$0', '$29', '$249 a year']],
  ])('shows the plans at %s without selling them', async (path, name, prices) => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(path);
    const plans = harness.routeNativeElement!.querySelector('app-product-plans')!;
    expect(texts(plans, '.price')).toEqual(prices);
    expect(plans.textContent).toContain('Prices and plans may change');
    const mail = new URL(plans.querySelector<HTMLAnchorElement>('a.button')!.href);
    expect(mail.pathname).toBe('support@rogers-soft-tech.com');
    expect(mail.searchParams.get('subject')).toBe(`Tell me when ${name} is ready`);
  });
});

describe('page metadata', () => {
  it('gives every page its own title, description and canonical address', async () => {
    TestBed.inject(PageMetadata).start();
    const seen = new Set<string>();
    for (const path of ['/', '/devflightdeck', '/rigwrench', '/privacy', '/terms']) {
      await TestBed.inject(Router).navigateByUrl(path);
      const content = (selector: string) =>
        document.head.querySelector(selector)?.getAttribute('content');
      expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
        SITE_ORIGIN + path,
      );
      expect(content('meta[property="og:title"]')).toBe(document.title);
      seen.add(document.title).add(content('meta[name="description"]')!);
    }
    expect(seen.size).toBe(10);
  });
});

describe('analytics consent', () => {
  const script = () => document.head.querySelector('script[src*="googletagmanager"]');
  type Win = Window & { dataLayer?: ArrayLike<unknown>[] };
  const layer = () => ((window as Win).dataLayer ?? []).map((entry) => Array.from(entry));

  afterEach(() => {
    script()?.remove();
    delete (window as Win).dataLayer;
  });

  async function banner() {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const click = async (name: string) => {
      const buttons = [...fixture.nativeElement.querySelectorAll('app-consent-banner button')];
      buttons.find((button) => button.textContent === name).click();
      await fixture.whenStable();
    };
    return { page: fixture.nativeElement as HTMLElement, click };
  }

  it('loads nothing from Google before a choice or after Decline', async () => {
    const { page, click } = await banner();
    expect(script()).toBeNull();
    TestBed.inject(Analytics).event('cta_click', { cta: 'x', location: 'y' });
    expect(layer()).toEqual([]);

    await click('Decline');
    expect(script()).toBeNull();
    expect(localStorage.getItem(CONSENT_KEY)).toBe('denied');
    expect(page.querySelector('app-consent-banner section')).toBeNull();
  });

  it('loads Google Analytics after Accept, refuses ad features and counts clicks', async () => {
    const { page, click } = await banner();
    await click('Accept');
    expect(script()?.getAttribute('src')).toContain(MEASUREMENT_ID);
    expect(layer()[0]).toEqual([
      'consent',
      'default',
      expect.objectContaining({ ad_storage: 'denied', ad_user_data: 'denied' }),
    ]);
    const button = page.querySelector<HTMLAnchorElement>('app-site-header .button')!;
    button.addEventListener('click', (event) => event.preventDefault());
    button.click();
    expect(layer().at(-1)).toEqual([
      'event',
      'cta_click',
      { cta: 'engineering_atlas', location: 'header' },
    ]);
  });
});
