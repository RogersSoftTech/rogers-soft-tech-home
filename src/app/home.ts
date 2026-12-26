import { NgTemplateOutlet } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Analytics } from './analytics';
import { AtlasLinks } from './atlas-link';
import { DrawingSheet } from './drawing-sheet';
import { labs, products } from './products';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.css',
  imports: [DrawingSheet, NgTemplateOutlet],
})
export class Home {
  protected readonly atlas = inject(AtlasLinks);
  protected readonly products = products;
  protected readonly labs = labs;
  private readonly analytics = inject(Analytics);

  protected cta(cta: string, location: string): void {
    this.analytics.event('cta_click', { cta, location });
  }

  protected opened(product: string): void {
    this.analytics.event('product_click', { product });
  }
}
