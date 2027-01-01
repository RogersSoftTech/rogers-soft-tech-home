import { provideLocationMocks } from '@angular/common/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { CONSENT_KEY } from './analytics';
import { App } from './app';
import { SiteVersion, VERSION_URL } from './site-version';

const CURRENT = '2026.12.31 (11df85b)';
const NEWER = '2027.01.02 (abc1234)';
const HOUR = 60 * 60 * 1000;

describe('site version and update notice', () => {
  const request = vi.fn();

  beforeEach(() => {
    vi.useFakeTimers();
    request.mockReset();
    vi.stubGlobal('fetch', request);
    localStorage.setItem(CONSENT_KEY, 'denied');
    TestBed.configureTestingModule({ providers: [provideRouter([]), provideLocationMocks()] });
  });

  afterEach(() => {
    TestBed.resetTestingModule();
    document.querySelector('meta[name="app-version"]')?.remove();
    localStorage.clear();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  async function open(version: string | null = CURRENT) {
    if (version) {
      const meta = document.createElement('meta');
      meta.name = 'app-version';
      meta.content = version;
      document.head.append(meta);
    }
    const fixture = TestBed.createComponent(App);
    fixture.autoDetectChanges();
    await vi.advanceTimersByTimeAsync(10);
    const element = fixture.nativeElement as HTMLElement;
    return {
      footer: () => element.querySelector('footer')!.textContent,
      notice: () => element.querySelector('app-update-notice section'),
      press: async (name: string) => {
        [...element.querySelectorAll<HTMLButtonElement>('app-update-notice button')]
          .find((button) => button.textContent?.trim() === name)!
          .click();
        await vi.advanceTimersByTimeAsync(10);
      },
      siteNowHas: async (latest: string) => {
        request.mockResolvedValueOnce(Response.json({ version: latest }));
        await vi.advanceTimersByTimeAsync(HOUR);
      },
    };
  }

  it('shows the version in the footer, and no notice while the site has the same one', async () => {
    const site = await open();
    expect(site.footer()).toContain(`Version ${CURRENT}`);
    await site.siteNowHas(CURRENT);
    expect(request).toHaveBeenCalledWith(VERSION_URL, { cache: 'no-cache' });
    expect(site.notice()).toBeNull();
  });

  it('shows no version and never checks when the build has none', async () => {
    const site = await open(null);
    await vi.advanceTimersByTimeAsync(HOUR);
    expect(site.footer()).not.toContain('Version');
    expect(request).not.toHaveBeenCalled();
  });

  it('offers a refresh when the site has another version', async () => {
    const site = await open();
    const refresh = vi
      .spyOn(TestBed.inject(SiteVersion), 'refresh')
      .mockImplementation(() => undefined);
    await site.siteNowHas(NEWER);
    expect(site.notice()?.textContent).toContain('New version available.');
    expect(refresh).not.toHaveBeenCalled();
    await site.press('Refresh');
    expect(refresh).toHaveBeenCalledOnce();
  });

  it('hides after Later until the site changes again', async () => {
    const site = await open();
    await site.siteNowHas(NEWER);
    await site.press('Later');
    await site.siteNowHas(NEWER);
    expect(site.notice()).toBeNull();
    await site.siteNowHas('2027.01.03 (def5678)');
    expect(site.notice()).not.toBeNull();
  });

  it('waits for the cookie question', async () => {
    localStorage.clear();
    const site = await open();
    await site.siteNowHas(NEWER);
    expect(site.notice()).toBeNull();
  });

  it('checks on return, at most once a minute, and not while hidden', async () => {
    await open();
    request.mockResolvedValue(new Response('', { status: 503 }));
    const visibility = vi.spyOn(document, 'visibilityState', 'get').mockReturnValue('hidden');
    await vi.advanceTimersByTimeAsync(HOUR);
    expect(request).not.toHaveBeenCalled();
    visibility.mockReturnValue('visible');
    document.dispatchEvent(new Event('visibilitychange'));
    document.dispatchEvent(new Event('visibilitychange'));
    expect(request).toHaveBeenCalledOnce();
  });

  it('ignores a failed check and tries again', async () => {
    const site = await open();
    request.mockRejectedValueOnce(new TypeError('offline'));
    await vi.advanceTimersByTimeAsync(HOUR);
    expect(site.notice()).toBeNull();
    await site.siteNowHas(NEWER);
    expect(site.notice()).not.toBeNull();
  });
});
