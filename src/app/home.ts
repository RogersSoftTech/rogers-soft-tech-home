import { Component, DestroyRef, inject, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import {
  applyTheme,
  isThemePreference,
  readThemePreference,
  saveThemePreference,
  watchSystemTheme,
  type ThemePreference,
} from 'rogers-soft-tech-design/theme-preference';

interface Product {
  name: string;
  category: string;
  description: string;
  technologies: string;
  /** Omit for a description-only card, such as a private project. */
  url?: string;
  callToAction?: string;
  status?: string;
  disclaimer?: string;
  image?: {
    src: string;
    alt: string;
  };
}


@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.css',
  imports: [NgTemplateOutlet],
})
export class Home {
  protected readonly themePreference = signal<ThemePreference>(readThemePreference());

  constructor() {
    // Shared System / Light / Dark logic from rogers-soft-tech-design (ADR-0007).
    const stopWatching = watchSystemTheme(() => applyTheme(this.themePreference()));
    inject(DestroyRef).onDestroy(stopWatching);
    applyTheme(this.themePreference());
  }

  protected changeTheme(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    if (!isThemePreference(value)) {
      return;
    }

    this.themePreference.set(value);
    applyTheme(value);
    saveThemePreference(value);
  }

  protected readonly productSections: readonly {
    id: string;
    title: string;
    eyebrow: string;
    description: string;
    cardLabel: string;
    products: readonly Product[];
  }[] = [
    {
      id: 'products-applications',
      title: 'Products & Applications',
      eyebrow: 'Our products',
      description: 'Engineering education and software applications.',
      cardLabel: 'PRODUCT',
      products: [
        {
          name: 'Engineering Atlas',
          category: 'Engineering Education',
          status: 'Coming Soon',
          description:
            'Practical software engineering education, hands-on assignments, system design, and professional development.',
          technologies: 'TypeScript and C#',
          url: 'https://engineering-atlas.rogers-soft-tech.com/coming-soon',
          callToAction: 'Explore Engineering Atlas',
          image: {
            src: '/engineering-atlas-logo.png',
            alt: 'Engineering Atlas education badge',
          },
        },
        {
          name: 'My Money',
          category: 'Personal Finance',
          status: 'Coming Soon',
          description:
            'A clear, private view of your income, bills, and pay dates, planned month by month.',
          technologies: 'TypeScript and C#',
          url: 'https://my-money.rogers-soft-tech.com/',
          callToAction: 'Explore My Money',
        },
      ],
    },
    {
      id: 'labs',
      title: 'Rogers Soft Tech Labs',
      eyebrow: 'Our labs',
      description: 'A space for experimentation, creative engineering, and recreational software projects.',
      cardLabel: 'LABS',
      products: [
        {
          name: 'MassLottery',
          category: 'Recreational Application',
          description:
            'An independent recreational application for Massachusetts Lottery random number generation.',
          technologies: 'Python and Flask',
          url: 'https://mass-lottery.rogers-soft-tech.com/',
          callToAction: 'Explore MassLottery',
          disclaimer:
            'For entertainment purposes only. This application is not affiliated with the Massachusetts State Lottery and does not improve the odds of winning.',
          image: {
            src: '/mass-lottery-emblem.png',
            alt: 'Mass Lottery logo with lottery balls',
          },
        },
        {
          name: 'Workstation Provisioning',
          category: 'Developer Tooling',
          status: 'Release Candidate',
          description:
            'Repeatable, configuration-driven setup of Windows 11 engineering workstations: IDEs, SDKs, WSL, Docker services, and AI tools, with verification and restart recovery.',
          technologies: 'PowerShell and Docker',
        },
      ],
    },
  ];
}
