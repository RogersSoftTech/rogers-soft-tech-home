import { DOCUMENT } from '@angular/common';
import { computed, DestroyRef, inject, Injectable, signal } from '@angular/core';

export const VERSION_URL = '/version.json';
const HOUR = 60 * 60 * 1000;
const MINUTE = 60 * 1000;

/**
 * Knows which version this page was loaded with and whether the site now has another one. The rule is
 * docs/website-updates.md in rogers-soft-tech-design. The build writes the version (tools/stamp-version.mjs);
 * `ng serve` has none, so nothing shows.
 */
@Injectable({ providedIn: 'root' })
export class SiteVersion {
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly running = signal<string | null>(null);
  private readonly latest = signal<string | null>(null);
  private readonly postponed = signal<string | null>(null);
  private lastCheck = 0;

  /** The running version, such as "2026.12.31 (11df85b)". Null until `start`, and when the build did not set one. */
  readonly current = this.running.asReadonly();

  readonly updateAvailable = computed(() => {
    const latest = this.latest();
    return latest !== null && latest !== this.running() && latest !== this.postponed();
  });

  /** Call once, in the browser: pre-built pages don't know their version yet. */
  start(): void {
    const version = this.document.querySelector<HTMLMetaElement>(
      'meta[name="app-version"]',
    )?.content;
    if (!version || this.running()) {
      return;
    }
    this.running.set(version);
    this.lastCheck = Date.now();
    const check = () => void this.check();
    this.document.addEventListener('visibilitychange', check);
    const timer = setInterval(check, HOUR);
    this.destroyRef.onDestroy(() => {
      this.document.removeEventListener('visibilitychange', check);
      clearInterval(timer);
    });
  }

  /** Hides the notice until the site changes again or the page is opened again. */
  postpone(): void {
    this.postponed.set(this.latest());
  }

  refresh(): void {
    this.document.location.reload();
  }

  private async check(): Promise<void> {
    if (this.document.visibilityState !== 'visible' || Date.now() - this.lastCheck < MINUTE) {
      return;
    }
    this.lastCheck = Date.now();
    try {
      const response = await fetch(VERSION_URL, { cache: 'no-cache' });
      if (response.ok) {
        const { version } = (await response.json()) as { version?: string };
        this.latest.set(version ?? null);
      }
    } catch {
      // Offline, or the site is being updated: the next check tries again.
    }
  }
}
