import { Component, computed, inject, input } from '@angular/core';
import { Analytics } from './analytics';

export interface Plan {
  name: string;
  price: string;
  /** What the price covers, such as how it is paid. */
  terms: string;
  features: readonly string[];
}

/** A product's planned free and paid plans. Nothing is sold here: the button writes an email that asks to be told. */
@Component({
  selector: 'app-product-plans',
  template: `
    <div class="plans">
      @for (plan of plans(); track plan.name) {
        <div class="plan">
          <h3>{{ plan.name }}</h3>
          <p class="price">{{ plan.price }}</p>
          <p class="terms">{{ plan.terms }}</p>
          <ul>
            @for (feature of plan.features; track feature) {
              <li>{{ feature }}</li>
            }
          </ul>
        </div>
      }
    </div>
    <div class="interest">
      <a class="button" [href]="mail()" (click)="count()">Email me when it’s ready</a>
      <p>
        This opens an email to support&#64;rogers-soft-tech.com. We’ll write once when
        {{ product() }} is ready, and you don’t owe anything. Prices and plans may change before
        then.
      </p>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
    .plans {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));
      gap: 24px;
      margin-top: 32px;
    }
    .plan {
      padding: 28px;
      border: 1px solid var(--rst-silver-edge);
      border-radius: 8px;
      background: var(--rst-surface);
    }
    h3 {
      margin: 0;
      font-size: 22px;
      line-height: 1.3;
    }
    p {
      margin: 0;
      line-height: 1.6;
    }
    .price {
      margin-top: 12px;
      font-family: var(--rst-font-heading);
      font-size: 32px;
      font-weight: 800;
      line-height: 1.2;
    }
    .terms {
      margin-top: 4px;
      color: var(--rst-muted);
    }
    ul {
      margin: 20px 0 0;
      padding-left: 20px;
      line-height: 1.55;
    }
    li + li {
      margin-top: 8px;
    }
    .interest {
      display: flex;
      flex-wrap: wrap;
      gap: 16px 24px;
      align-items: center;
      margin-top: 28px;
    }
    .interest p {
      flex: 1 1 320px;
      max-width: 65ch;
      color: var(--rst-muted);
    }
  `,
})
export class ProductPlans {
  readonly product = input.required<string>();
  /** Names the product in analytics. */
  readonly id = input.required<string>();
  readonly plans = input.required<readonly Plan[]>();

  private readonly analytics = inject(Analytics);
  protected readonly mail = computed(
    () =>
      `mailto:support@rogers-soft-tech.com?subject=${encodeURIComponent(`Tell me when ${this.product()} is ready`)}` +
      `&body=${encodeURIComponent('Which plan interests you, and what would you use it for?\n\n')}`,
  );

  protected count(): void {
    this.analytics.event('cta_click', { cta: `${this.id()}_interest`, location: 'plans' });
  }
}
