import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { inject, Injectable, PLATFORM_ID, signal } from '@angular/core';

export type ConsentChoice = 'granted' | 'denied';
export const CONSENT_KEY = 'analytics-consent';
/** The Google Analytics 4 property for this site. Not a secret: every GA4 site sends its ID to the browser. */
export const MEASUREMENT_ID = 'G-NZT8G791JR';

type GtagWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  [disableFlag: `ga-disable-${string}`]: boolean | undefined;
};

/**
 * Google Analytics 4, only after the visitor accepts. Until then no Google script loads and no cookie is set.
 * Events never carry anything a visitor types.
 */
@Injectable({ providedIn: 'root' })
export class Analytics {
  private readonly document = inject(DOCUMENT);
  private readonly window = (
    isPlatformBrowser(inject(PLATFORM_ID)) ? this.document.defaultView : null
  ) as GtagWindow | null;
  private readonly choice = signal<ConsentChoice | null>(this.readChoice());
  private loaded = false;

  /** The visitor's choice, or null before they choose. */
  readonly consent = this.choice.asReadonly();

  start(): void {
    if (this.choice() === 'granted') {
      this.load();
    }
  }

  accept(): void {
    this.save('granted');
    if (this.window) {
      this.window[`ga-disable-${MEASUREMENT_ID}`] = false;
    }
    this.load();
  }

  decline(): void {
    this.save('denied');
    if (!this.window) {
      return;
    }
    // Google's documented opt-out switch: while true, gtag sends nothing for this ID.
    this.window[`ga-disable-${MEASUREMENT_ID}`] = true;
    this.deleteCookies();
  }

  /** Counts one action of a consenting visitor. */
  event(name: 'cta_click' | 'product_click', parameters: Record<string, string>): void {
    if (this.choice() === 'granted') {
      this.window?.gtag?.('event', name, parameters);
    }
  }

  private load(): void {
    const win = this.window;
    if (!win || this.loaded) {
      return;
    }
    this.loaded = true;
    const dataLayer = (win.dataLayer = win.dataLayer ?? []);
    // gtag.js expects the arguments object itself, as in Google's snippet.
    win.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      dataLayer.push(arguments);
    };
    win.gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
    win.gtag('js', new Date());
    win.gtag('config', MEASUREMENT_ID, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
    const script = this.document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`;
    this.document.head.appendChild(script);
  }

  private readChoice(): ConsentChoice | null {
    try {
      const saved = this.window?.localStorage.getItem(CONSENT_KEY);
      return saved === 'granted' || saved === 'denied' ? saved : null;
    } catch {
      return null;
    }
  }

  private save(choice: ConsentChoice): void {
    this.choice.set(choice);
    try {
      this.window?.localStorage.setItem(CONSENT_KEY, choice);
    } catch {
      // Storage is blocked: the choice lasts until the page is closed.
    }
  }

  private deleteCookies(): void {
    const host = this.document.location.hostname;
    const domains = ['', ...host.split('.').map((_, i, parts) => `; domain=.${parts.slice(i).join('.')}`)];
    for (const cookie of this.document.cookie.split(';')) {
      const name = cookie.split('=')[0].trim();
      if (name.startsWith('_ga')) {
        for (const domain of domains) {
          this.document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`;
        }
      }
    }
  }
}
