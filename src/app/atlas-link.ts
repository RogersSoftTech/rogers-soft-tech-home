import { afterNextRender, inject, Injectable, signal } from '@angular/core';
import { DOCUMENT } from '@angular/common';

/** The product's current address. It keeps the former name, Engineering Atlas, until a new subdomain is chosen. */
export const ATLAS_ORIGIN = 'https://engineering-atlas.rogers-soft-tech.com';

/**
 * Links to Runbook & Reason. When a visitor arrives from a tagged campaign link, the same utm_* tags go along, so a
 * waitlist signup there can be credited to the post or ad that started the visit here.
 */
@Injectable({ providedIn: 'root' })
export class AtlasLinks {
  private readonly tags = signal('');

  constructor() {
    const document = inject(DOCUMENT);
    afterNextRender(() => this.tags.set(campaignTags(document.location.search)));
  }

  to(path: string): string {
    return `${ATLAS_ORIGIN}${path}${this.tags() ? `?${this.tags()}` : ''}`;
  }
}

function campaignTags(search: string): string {
  const all = new URLSearchParams(search);
  const kept = new URLSearchParams();
  for (const name of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']) {
    const value = all.get(name)?.trim();
    if (value) {
      kept.set(name, value.slice(0, 100));
    }
  }
  return kept.toString();
}
