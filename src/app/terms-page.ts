import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-terms-page',
  imports: [RouterLink],
  template: `
    <article class="legal">
      <h1>Terms of Use</h1>
      <p class="updated">Last updated December 29, 2026</p>
      <p>
        These terms cover rogers-soft-tech.com and the public pages of Runbook &amp; Reason, both run
        by Rogers Soft Tech. By using them you accept these terms. If a product has its own terms,
        those apply to that product.
      </p>

      <h2>Using the content</h2>
      <p>
        You may read, link to and share these pages. The text, lessons, images, logos and code
        belong to Rogers Soft Tech or its licensors. Ask us before you republish or sell any of it.
        Short quotes with a link are fine.
      </p>

      <h2>Educational content</h2>
      <p>
        Lessons, examples and exercises are for learning. We work to keep them accurate, but we
        don't promise that they are complete, free of errors or right for your situation. Test any
        code or design before you rely on it. We don't promise a job, a promotion or an interview
        result.
      </p>

      <h2>Products in development</h2>
      <p>
        Products marked as in development or coming soon may change, be delayed or never be
        released. Joining a waitlist is free and doesn't commit you or us to anything.
      </p>

      <h2>MassLottery</h2>
      <p>
        MassLottery is for entertainment only. It is not affiliated with the Massachusetts State
        Lottery and does not improve the odds of winning.
      </p>

      <h2>Acceptable use</h2>
      <p>
        Don't try to break into, overload or disrupt these sites, and don't use them for anything
        unlawful.
      </p>

      <h2>No warranty</h2>
      <p>
        The sites are provided as they are, without warranties of any kind, to the extent the law
        allows. To the same extent, Rogers Soft Tech is not liable for losses that come from using
        them. Nothing here limits rights that the law doesn't allow us to limit.
      </p>

      <h2>Other sites</h2>
      <p>We link to sites we don't run, such as LinkedIn and GitHub. Their own terms apply there.</p>

      <h2>Privacy and contact</h2>
      <p>
        See our <a routerLink="/privacy">Privacy Policy</a>. Questions about these terms:
        <a href="mailto:support@rogers-soft-tech.com">support&#64;rogers-soft-tech.com</a>. If the
        terms change, the date at the top changes too.
      </p>
    </article>
  `,
})
export class TermsPage {}
