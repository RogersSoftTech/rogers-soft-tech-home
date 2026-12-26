import { Component } from '@angular/core';

/** The hero picture: the company logo set out like a part on an engineering drawing, with its four callouts. */
@Component({
  selector: 'app-drawing-sheet',
  template: `
    <svg
      viewBox="0 0 560 480"
      role="img"
      aria-label="The Rogers Soft Tech logo drawn as a part on an engineering drawing, with four callouts: learn, design, build and advance."
    >
      <rect class="edge" x="1" y="1" width="558" height="478" />
      <rect class="frame" x="16" y="16" width="528" height="448" />
      <path class="tick" d="M148 1V16M280 1V16M412 1V16M148 464V479M280 464V479M412 464V479" />
      <path class="tick" d="M1 128H16M1 240H16M1 352H16M544 128H559M544 240H559M544 352H559" />

      <path class="center" d="M280 34V396M96 214H464" />
      <circle class="construction" cx="280" cy="214" r="158" />
      <image href="/rogers-soft-tech-logo.webp" x="140" y="74" width="280" height="280" />

      <g class="leader">
        <path d="M168 102 126 66H44" />
        <path d="M392 102 434 66H516" />
        <path d="M168 326 126 362H44" />
        <path d="M392 326 434 362H516" />
        <circle cx="168" cy="102" r="4" />
        <circle cx="392" cy="102" r="4" />
        <circle cx="168" cy="326" r="4" />
        <circle cx="392" cy="326" r="4" />
      </g>
      <g class="callout">
        <text x="44" y="56">Learn</text>
        <text x="516" y="56" text-anchor="end">Design</text>
        <text x="44" y="384">Build</text>
        <text x="516" y="384" text-anchor="end">Advance</text>
      </g>

      <g class="title-block">
        <path d="M250 464V406H544M250 435H544M430 435V464" />
        <text class="name" x="262" y="426">Rogers Soft Tech</text>
        <text x="262" y="455">Software and education</text>
        <text x="442" y="455">Scale 1:1</text>
      </g>
    </svg>
  `,
  styles: `
    svg {
      display: block;
      width: 100%;
      height: auto;
      background: var(--rst-surface);
    }
    rect,
    path,
    circle {
      fill: none;
      stroke: var(--rst-ink);
      stroke-width: 1;
    }
    .edge,
    .tick {
      stroke: var(--rst-silver-edge);
    }
    .frame {
      stroke-width: 1.5;
    }
    .center {
      stroke: var(--rst-accent);
      stroke-dasharray: 22 5 4 5;
      opacity: 0.55;
    }
    .construction {
      stroke: var(--rst-accent);
      stroke-dasharray: 5 5;
    }
    .leader circle {
      fill: var(--rst-ink);
    }
    text {
      fill: var(--rst-ink);
      font-family: var(--rst-font-body);
      font-size: 14px;
    }
    .callout text {
      font-family: var(--rst-font-heading);
      font-size: 24px;
      font-weight: 700;
    }
    .name {
      font-weight: 700;
    }
  `,
})
export class DrawingSheet {}
