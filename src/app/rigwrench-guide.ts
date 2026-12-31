import { Component, computed, signal } from '@angular/core';
import { GUIDE_SPOTS } from './rigwrench-guide-spots';

interface GuideStep {
  /** Picture name in public/rigwrench/guide. */
  name: keyof typeof GUIDE_SPOTS;
  title: string;
  text: string;
  /** What selecting the highlighted part does. The last step has none. */
  action?: string;
}

const STEPS: readonly GuideStep[] = [
  {
    name: 'start',
    title: 'Start with a check',
    text: 'A new PC has six steps to go through. The first one looks at the PC and changes nothing.',
    action: 'Check this PC',
  },
  {
    name: 'checked',
    title: 'See what you already have',
    text: 'Green tiles are already installed. Don’t need one of the others? Select it, such as Zoom.',
    action: 'Select the Zoom tile',
  },
  {
    name: 'details',
    title: 'Leave out what you don’t need',
    text: 'Each tile shows its details, and you decide whether to install it.',
    action: 'Leave it out',
  },
  {
    name: 'ready',
    title: 'Install the rest at once',
    text: 'One button installs everything that is missing, and leaves what you have as it is.',
    action: 'Install the applications',
  },
  {
    name: 'installing',
    title: 'Watch the tiles light up',
    text: 'It installs one application at a time and checks each one. This takes a while on a real PC, so skip ahead here.',
    action: 'Skip ahead',
  },
  {
    name: 'installed',
    title: 'Set up Git and VS Code',
    text: 'It sets your name for Git commits, creates a folder for your code, and adds the VS Code extensions.',
    action: 'Set up Git and VS Code',
  },
  {
    name: 'configured',
    title: 'Start the databases',
    text: 'SQL Server, PostgreSQL, Redis, and Kafka start in containers, ready for development.',
    action: 'Start the databases',
  },
  {
    name: 'databases',
    title: 'Prove that it all works',
    text: 'Every tile is green. The last step runs each tool instead of assuming it installed correctly.',
    action: 'Verify this PC',
  },
  {
    name: 'verified',
    title: 'Ready to work',
    text: 'All that’s left are the sign-ins only you can do, with the command for each one.',
  },
];

/** A click-through of the app. The pictures are its real screens with sample data: tools/rigwrench-guide.mjs takes them. */
@Component({
  selector: 'app-rigwrench-guide',
  template: `
    <div class="caption">
      <div aria-live="polite">
        <p class="count">Step {{ index() + 1 }} of {{ steps.length }}</p>
        <h3>{{ step().title }}</h3>
        <p>{{ step().text }}</p>
      </div>
      <div class="buttons">
        <button
          type="button"
          class="button quiet"
          [disabled]="index() === 0"
          (click)="go(index() - 1)"
        >
          Back
        </button>
        @if (step().action) {
          <button type="button" class="button" (click)="go(index() + 1)">Next</button>
        } @else {
          <button type="button" class="button" (click)="go(0)">Start again</button>
        }
      </div>
    </div>
    <div class="screen">
      @for (scheme of schemes; track scheme) {
        <picture [class]="scheme">
          <source
            media="(max-width: 620px)"
            [attr.srcset]="path(step().name, 'phone', scheme)"
            width="800"
            height="1240"
          />
          <img
            loading="lazy"
            [src]="path(step().name, 'wide', scheme)"
            [alt]="'RigWrench: ' + step().title"
            width="1800"
            height="1350"
          />
        </picture>
      }
      @if (step().action; as action) {
        <button
          type="button"
          class="spot"
          [style]="spot()"
          [attr.aria-label]="action"
          (click)="go(index() + 1)"
        ></button>
      }
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
    .caption {
      display: flex;
      flex-wrap: wrap;
      gap: 16px 40px;
      align-items: end;
      justify-content: space-between;
      margin-bottom: 20px;
    }
    .caption > div:first-child {
      flex: 1 1 320px;
      min-height: 124px;
    }
    h3 {
      margin: 0 0 6px;
      font-size: 24px;
      line-height: 1.3;
    }
    p {
      max-width: 65ch;
      margin: 0;
      line-height: 1.55;
    }
    .count {
      color: var(--rst-muted);
      font-size: 15px;
    }
    .buttons {
      display: flex;
      gap: 12px;
    }
    .button {
      border: 0;
      font: inherit;
      font-weight: 700;
      cursor: pointer;
    }
    .button:disabled {
      opacity: 0.5;
      cursor: default;
    }
    .screen {
      position: relative;
      overflow: hidden;
      border: 1px solid var(--rst-silver-edge);
      border-radius: 8px;
    }
    img {
      display: block;
      width: 100%;
      height: auto;
    }
    .dark,
    :host-context(.app-dark) .light {
      display: none;
    }
    :host-context(.app-dark) .dark {
      display: inline;
    }
    .spot {
      position: absolute;
      top: calc(var(--wide-top) - 6px);
      left: calc(var(--wide-left) - 6px);
      width: calc(var(--wide-width) + 12px);
      height: calc(var(--wide-height) + 12px);
      padding: 0;
      border: 3px solid #ff9d2e;
      border-radius: 10px;
      background: transparent;
      cursor: pointer;
      animation: pulse 1.6s ease-out infinite;
    }
    .spot:hover {
      background: rgb(255 157 46 / 18%);
    }
    @keyframes pulse {
      from {
        box-shadow: 0 0 0 0 rgb(255 157 46 / 70%);
      }
      to {
        box-shadow: 0 0 0 16px rgb(255 157 46 / 0%);
      }
    }
    @media (max-width: 620px) {
      .buttons {
        width: 100%;
      }
      .buttons .button {
        flex: 1;
      }
      .spot {
        top: calc(var(--phone-top) - 6px);
        left: calc(var(--phone-left) - 6px);
        width: calc(var(--phone-width) + 12px);
        height: calc(var(--phone-height) + 12px);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .spot {
        animation: none;
      }
    }
  `,
})
export class RigWrenchGuide {
  protected readonly steps = STEPS;
  protected readonly schemes = ['light', 'dark'] as const;
  protected readonly index = signal(0);
  protected readonly step = computed(() => STEPS[this.index()]);
  protected readonly spot = computed(() => {
    const sizes = Object.entries(GUIDE_SPOTS[this.step().name]);
    return Object.fromEntries(
      sizes.flatMap(([size, box]) =>
        ['left', 'top', 'width', 'height'].map((side, part) => [
          `--${size}-${side}`,
          `${box[part]}%`,
        ]),
      ),
    );
  });

  protected path(name: string, size: 'wide' | 'phone', scheme: string): string {
    return `/rigwrench/guide/${name}-${size}-${scheme}.webp`;
  }

  protected go(index: number): void {
    this.index.set(index);
    this.preload(STEPS[index + 1]);
  }

  /** Fetches the next picture early, so the step after this one shows at once. */
  private preload(next?: GuideStep): void {
    if (next) {
      const size = matchMedia('(max-width: 620px)').matches ? 'phone' : 'wide';
      const scheme = document.documentElement.classList.contains('app-dark') ? 'dark' : 'light';
      new Image().src = this.path(next.name, size, scheme);
    }
  }
}
