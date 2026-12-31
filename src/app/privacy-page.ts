import { Component, inject } from '@angular/core';
import { Analytics } from './analytics';
import { AtlasLinks } from './atlas-link';

/** Describes only what the site does. Changing what is collected means changing this page in the same pull request. */
@Component({
  selector: 'app-privacy-page',
  template: `
    <article class="legal">
      <h1>Privacy Policy</h1>
      <p class="updated">Last updated December 31, 2026</p>
      <p>
        This policy covers rogers-soft-tech.com, run by Rogers Soft Tech. Our products have their
        own policies, including the
        <a [href]="atlas.to('/privacy')">RunbookAtlas privacy policy</a>. Questions:
        <a href="mailto:support@rogers-soft-tech.com">support&#64;rogers-soft-tech.com</a>.
      </p>

      <h2>Analytics</h2>
      <p>
        If you accept analytics cookies, we use Google Analytics 4 to count visits. It records the
        pages you view, which buttons and links you use, how far you scroll, the site or campaign
        link that brought you here, your approximate location, and your device, browser and
        language. Google Analytics 4 does not log or store IP addresses. We refuse Google's
        advertising and personalization options, and we do not sell this data. Google keeps it for
        14 months at most.
      </p>
      <p>
        Google Analytics sets first-party cookies whose names start with <code>_ga</code> and which
        last up to 2 years. If you decline, no Google script loads and none of these cookies are
        set. See
        <a href="https://policies.google.com/technologies/partner-sites"
          >how Google uses information from sites that use its services</a
        >.
      </p>
      <p>
        Your choice:
        <strong>{{
          analytics.consent() === 'granted'
            ? 'accepted'
            : analytics.consent() === 'denied'
              ? 'declined'
              : 'not made yet, so nothing is collected'
        }}</strong
        >.
      </p>
      <p class="choices">
        <button type="button" class="button" (click)="analytics.accept()">Accept analytics</button>
        <button type="button" class="button" (click)="analytics.decline()">
          Decline and delete cookies
        </button>
      </p>

      <h2>Stored in your browser</h2>
      <p>
        Your theme and your analytics choice are saved in your browser's local storage. They are
        not sent to us.
      </p>

      <h2>Campaign links</h2>
      <p>
        If you arrive from one of our posts or ads, the address may carry tags that name it, such as
        "linkedin". Links from here to RunbookAtlas pass those tags along, so we can tell which
        posts lead people there. They describe the post, not you.
      </p>

      <h2>Email</h2>
      <p>
        If you write to us, we use your address and message to reply. If you ask to hear when a
        product is ready, we also use your address to tell you. Ask us to delete them at any time.
      </p>

      <h2>Hosting</h2>
      <p>
        The site runs on Microsoft Azure, which handles technical details such as your IP address
        to deliver pages and protect the service.
      </p>

      <h2>Changes</h2>
      <p>When this policy changes, the date at the top changes too.</p>
    </article>
  `,
  styles: `
    .choices {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
    }
    button {
      border: 0;
      cursor: pointer;
      font-family: inherit;
      font-size: inherit;
    }
  `,
})
export class PrivacyPage {
  protected readonly analytics = inject(Analytics);
  protected readonly atlas = inject(AtlasLinks);
}
