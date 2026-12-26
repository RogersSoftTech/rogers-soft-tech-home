import { DestroyRef, inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import {
  applyTheme,
  isThemePreference,
  readThemePreference,
  saveThemePreference,
  watchSystemTheme,
  type ThemePreference,
} from 'rogers-soft-tech-design/theme-preference';

/** Shared System / Light / Dark logic from rogers-soft-tech-design (ADR-0007). Does nothing while pages are pre-built. */
@Injectable({ providedIn: 'root' })
export class Theme {
  private readonly browser = isPlatformBrowser(inject(PLATFORM_ID));
  readonly preference = signal<ThemePreference>(this.browser ? readThemePreference() : 'system');

  constructor() {
    if (this.browser) {
      const stopWatching = watchSystemTheme(() => applyTheme(this.preference()));
      inject(DestroyRef).onDestroy(stopWatching);
      applyTheme(this.preference());
    }
  }

  change(value: string): void {
    if (isThemePreference(value)) {
      this.preference.set(value);
      applyTheme(value);
      saveThemePreference(value);
    }
  }
}
