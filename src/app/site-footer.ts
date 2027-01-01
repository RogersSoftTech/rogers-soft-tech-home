import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AtlasLinks } from './atlas-link';
import { SiteVersion } from './site-version';

@Component({
  selector: 'app-site-footer',
  imports: [RouterLink],
  template: `
    <footer>
      <div class="inner">
        <div class="company">
          <strong>Rogers Soft Tech</strong>
          <p>Software Engineering &amp; Education</p>
          <a href="mailto:support@rogers-soft-tech.com">support&#64;rogers-soft-tech.com</a>
          @if (version.current(); as current) {
            <p class="version">Version {{ current }}</p>
          }
        </div>
        <nav aria-label="Footer">
          <ul>
            <li><a [href]="atlas.to('/welcome')">RunbookAtlas</a></li>
            <li><a href="/#products-applications">Products</a></li>
            <li><a href="/#about">About</a></li>
          </ul>
          <ul>
            <li><a href="mailto:support@rogers-soft-tech.com">Contact</a></li>
            <li><a href="https://www.linkedin.com/in/joseph-w-rogers/">LinkedIn</a></li>
            <li><a href="https://github.com/RogersSoftTech">GitHub</a></li>
          </ul>
          <ul>
            <li><a routerLink="/privacy">Privacy Policy</a></li>
            <li><a routerLink="/terms">Terms of Use</a></li>
          </ul>
        </nav>
      </div>
    </footer>
  `,
  styles: `
    footer {
      border-top: 1px solid var(--rst-line);
      background: var(--rst-sidebar);
    }
    .inner {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 32px 64px;
      max-width: 1240px;
      margin: 0 auto;
      padding: 48px 24px 96px;
    }
    strong {
      font-family: var(--rst-font-heading);
      font-size: 20px;
    }
    p {
      margin: 4px 0 12px;
      color: var(--rst-muted);
    }
    .version {
      margin: 12px 0 0;
      font-size: 14px;
    }
    nav {
      display: flex;
      flex-wrap: wrap;
      gap: 0 56px;
    }
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    a {
      color: var(--rst-ink);
      text-underline-offset: 4px;
    }
    li a {
      display: inline-block;
      padding: 7px 0;
    }
    a:hover {
      color: var(--rst-accent);
    }
    @media (max-width: 480px) {
      .inner {
        padding-right: 16px;
        padding-left: 16px;
      }
    }
  `,
})
export class SiteFooter {
  protected readonly atlas = inject(AtlasLinks);
  protected readonly version = inject(SiteVersion);
}
