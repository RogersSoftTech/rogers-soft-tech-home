import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ConsentBanner } from './consent-banner';
import { SiteFooter } from './site-footer';
import { SiteHeader } from './site-header';
import { UpdateNotice } from './update-notice';

@Component({
  imports: [ConsentBanner, RouterOutlet, SiteFooter, SiteHeader, UpdateNotice],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
