import { Component, inject } from '@angular/core';
import { Analytics } from './analytics';
import { AtlasLinks } from './atlas-link';
import { Theme } from './theme';

@Component({
  selector: 'app-site-header',
  template: `
    <header>
      <a class="brand" href="/">
        <img src="/rogers-soft-tech-mark.webp" alt="" width="48" height="48" />
        <span>Rogers Soft Tech<small>Software Engineering &amp; Education</small></span>
      </a>
      <nav aria-label="Main navigation">
        <a href="/#products-applications">Products</a>
        <a href="/#about">About</a>
        <a href="mailto:support@rogers-soft-tech.com">Contact</a>
      </nav>
      <label>
        <span class="visually-hidden">Theme</span>
        <select [value]="theme.preference()" (change)="change($event)">
          <option value="system">System</option>
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>
      </label>
      <a class="button" [href]="atlas.to('/welcome')" (click)="clicked()">Runbook &amp; Reason</a>
    </header>
  `,
  styles: `
    header {
      display: flex;
      align-items: center;
      gap: 12px 20px;
      max-width: 1240px;
      min-height: 84px;
      margin: 0 auto;
      padding: 12px 24px;
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-right: auto;
      color: var(--rst-ink);
      font-family: var(--rst-font-heading);
      font-size: 18px;
      font-weight: 800;
      line-height: 1.2;
      text-decoration: none;
      white-space: nowrap;
    }
    small {
      display: block;
      margin-top: 3px;
      color: var(--rst-muted);
      font-family: var(--rst-font-body);
      font-size: 13px;
      font-weight: 500;
    }
    nav {
      display: flex;
    }
    nav a {
      padding: 12px;
      color: var(--rst-ink);
      font-weight: 500;
      text-decoration: none;
    }
    nav a:hover {
      color: var(--rst-accent);
      text-decoration: underline;
      text-underline-offset: 5px;
    }
    select {
      min-height: 44px;
      padding: 8px;
      border: 1px solid var(--field-border);
      border-radius: 6px;
      background: var(--rst-surface);
      color: var(--rst-ink);
      font: inherit;
      font-size: 14px;
    }
    @media (max-width: 860px) {
      header {
        flex-wrap: wrap;
      }
      nav {
        order: 1;
        flex-basis: 100%;
        margin: -8px -12px 0;
      }
      .button {
        display: none;
      }
    }
    @media (max-width: 480px) {
      header {
        padding: 12px 16px;
      }
    }
    @media (max-width: 400px) {
      small {
        display: none;
      }
    }
  `,
})
export class SiteHeader {
  protected readonly theme = inject(Theme);
  protected readonly atlas = inject(AtlasLinks);
  private readonly analytics = inject(Analytics);

  protected change(event: Event): void {
    this.theme.change((event.target as HTMLSelectElement).value);
  }

  protected clicked(): void {
    this.analytics.event('cta_click', { cta: 'engineering_atlas', location: 'header' });
  }
}
