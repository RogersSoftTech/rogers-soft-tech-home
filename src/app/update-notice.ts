import { afterNextRender, Component, computed, inject } from '@angular/core';
import { Analytics } from './analytics';
import { SiteVersion } from './site-version';

/** Says that the site has a newer version than this open page. It never refreshes by itself. */
@Component({
  selector: 'app-update-notice',
  template: `
    <div role="status">
      @if (visible()) {
        <section aria-label="Site update">
          <p><strong>New version available.</strong> Refresh to see it.</p>
          <div class="actions">
            <button type="button" class="main" (click)="version.refresh()">Refresh</button>
            <button type="button" (click)="version.postpone()">Later</button>
          </div>
        </section>
      }
    </div>
  `,
  styles: `
    section {
      position: fixed;
      right: 16px;
      bottom: 16px;
      left: 16px;
      z-index: 10;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px 24px;
      max-width: 620px;
      margin: 0 auto;
      padding: 14px 18px;
      border: 1px solid var(--rst-silver-edge);
      border-radius: 8px;
      background: var(--rst-surface);
      box-shadow: 0 8px 24px rgb(0 0 0 / 18%);
      line-height: 1.5;
    }
    p {
      flex: 1 1 260px;
      margin: 0;
    }
    .actions {
      display: flex;
      gap: 10px;
    }
    button {
      min-height: 44px;
      padding: 8px 18px;
      border: 1px solid var(--action);
      border-radius: 6px;
      background: transparent;
      color: var(--action);
      cursor: pointer;
      font: inherit;
      font-weight: 600;
    }
    button:hover {
      background: var(--rst-surface-muted);
    }
    .main {
      background: var(--action);
      color: var(--action-ink);
    }
    .main:hover {
      background: var(--action-hover);
    }
  `,
})
export class UpdateNotice {
  protected readonly version = inject(SiteVersion);
  private readonly analytics = inject(Analytics);

  /** The cookie question uses the same place, so it goes first. */
  protected readonly visible = computed(
    () => this.version.updateAvailable() && this.analytics.consent() !== null,
  );

  constructor() {
    afterNextRender(() => this.version.start());
  }
}
