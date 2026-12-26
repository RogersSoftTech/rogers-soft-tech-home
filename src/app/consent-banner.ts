import { afterNextRender, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Analytics } from './analytics';

/** Asks before any analytics cookie is set. Accept and Decline carry the same weight. */
@Component({
  selector: 'app-consent-banner',
  imports: [RouterLink],
  template: `
    @if (ready() && analytics.consent() === null) {
      <section aria-label="Analytics cookies">
        <p>
          May we use Google Analytics cookies to count visits? It shows us which posts bring people
          here. Nothing is collected unless you accept.
          <a routerLink="/privacy">Privacy policy</a>
        </p>
        <div>
          <button type="button" (click)="analytics.accept()">Accept</button>
          <button type="button" (click)="analytics.decline()">Decline</button>
        </div>
      </section>
    }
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
      gap: 12px 24px;
      max-width: 860px;
      margin: 0 auto;
      padding: 16px 20px;
      border: 1px solid var(--rst-silver-edge);
      border-radius: 8px;
      background: var(--rst-surface);
      box-shadow: 0 8px 24px rgb(0 0 0 / 18%);
      font-size: 15px;
      line-height: 1.5;
    }
    p {
      flex: 1 1 380px;
      margin: 0;
    }
    div {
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
  `,
})
export class ConsentBanner {
  protected readonly analytics = inject(Analytics);
  /** Pre-built pages don't know the visitor's choice, so the banner waits for the browser. */
  protected readonly ready = signal(false);

  constructor() {
    afterNextRender(() => {
      this.analytics.start();
      this.ready.set(true);
    });
  }
}
