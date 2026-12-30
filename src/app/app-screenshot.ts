import { Component, input } from '@angular/core';

export interface Screenshot {
  /** File name in public/workstation-provisioning, without "-light.webp" or "-dark.webp". */
  name: string;
  alt: string;
  width: number;
  height: number;
  /** A narrower screenshot, saved as "<name>-phone", that stays readable on a phone. */
  phone?: { width: number; height: number };
}

/** A product screenshot that follows the site's theme. The hidden one is lazy, so browsers don't download it. */
@Component({
  selector: 'app-screenshot',
  template: `
    @for (scheme of schemes; track scheme) {
      <picture [class]="scheme">
        @if (shot().phone; as phone) {
          <source
            media="(max-width: 620px)"
            [attr.srcset]="path + shot().name + '-phone-' + scheme + '.webp'"
            [attr.width]="phone.width"
            [attr.height]="phone.height"
          />
        }
        <img
          loading="lazy"
          [src]="path + shot().name + '-' + scheme + '.webp'"
          [alt]="shot().alt"
          [width]="shot().width"
          [height]="shot().height"
        />
      </picture>
    }
  `,
  styles: `
    :host {
      display: block;
    }
    img {
      display: block;
      width: 100%;
      height: auto;
      border: 1px solid var(--rst-silver-edge);
      border-radius: 8px;
    }
    .dark,
    :host-context(.app-dark) .light {
      display: none;
    }
    :host-context(.app-dark) .dark {
      display: inline;
    }
  `,
})
export class AppScreenshot {
  readonly shot = input.required<Screenshot>();
  protected readonly path = '/workstation-provisioning/';
  protected readonly schemes = ['light', 'dark'] as const;
}
