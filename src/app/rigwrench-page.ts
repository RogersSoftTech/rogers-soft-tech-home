import { Component } from '@angular/core';
import { RigWrenchGuide } from './rigwrench-guide';
import { AppScreenshot, type Screenshot } from './app-screenshot';
import { ProductPlans, type Plan } from './product-plans';

/** Examples of what the app contains. The screenshots are the real app with sample data; README.md says how to update them. */
@Component({
  selector: 'app-rigwrench-page',
  templateUrl: './rigwrench-page.html',
  styleUrl: './rigwrench-page.css',
  imports: [RigWrenchGuide, AppScreenshot, ProductPlans],
})
export class RigWrenchPage {
  protected readonly plans: readonly Plan[] = [
    {
      name: 'Free',
      price: '$0',
      terms: 'For setting up your own PC',
      features: [
        'Checks, installs, configures, and verifies',
        'The built-in full and minimal setups',
        'Preview every change before it is made',
      ],
    },
    {
      name: 'Personal',
      price: '$29',
      terms: 'One payment, with a year of updates. For up to 5 PCs you own.',
      features: [
        'Everything in Free',
        'Your own setup, with any application from WinGet or the Microsoft Store',
        'The same setup on each of your PCs, or again after a reset',
      ],
    },
    {
      name: 'Business',
      price: '$249 a year',
      terms: 'For up to 25 PCs. Up to 100 PCs: $599 a year.',
      features: [
        'Everything in Personal',
        'Company packs with your branding, applications, and roles',
        'Silent installation on many PCs',
        'Support by email',
      ],
    },
  ];

  protected readonly install: Screenshot = {
    name: 'install',
    alt: 'The app installing Docker Desktop. Its six setup steps are listed, and 20 of 35 application tiles are lit as ready.',
    width: 2000,
    height: 2008,
    phone: { width: 944, height: 2699 },
  };
  protected readonly check: Screenshot = {
    name: 'check',
    alt: 'The Check this PC step, done, with 8 checks passed and none to look at.',
    width: 887,
    height: 1171,
  };
  protected readonly verify: Screenshot = {
    name: 'verify',
    alt: 'The Verify everything step, with 45 checks passed and three sign-ins left: GitHub CLI, Azure CLI and Azure Developer CLI.',
    width: 887,
    height: 1652,
  };
  protected readonly company: Screenshot = {
    name: 'company',
    alt: 'The app as Sample Accounting Company PC setup, with a green logo and an Accounting role of 8 applications.',
    width: 2000,
    height: 1132,
    phone: { width: 960, height: 1460 },
  };

  /** From config/applications.json in the workstation-provisioning repository. */
  protected readonly inventory = [
    {
      name: 'Development',
      applications:
        'Visual Studio 2026 Community, Visual Studio Code, .NET 8 and .NET 10 SDKs, Python, Node.js, Git, GitHub CLI, GitHub Desktop, Azure CLI, Azure Developer CLI, PowerShell 7, Windows Terminal, Postman, and draw.io',
    },
    {
      name: 'Infrastructure',
      applications:
        'WSL 2 with Ubuntu, Docker Desktop, SQL Server Developer Edition, PostgreSQL, Redis, Apache Kafka, SQL Server Management Studio, and pgAdmin',
    },
    {
      name: 'AI',
      applications:
        'Claude Desktop, Claude Code, GitHub Copilot, and ChatGPT Desktop, with Augment Code as an option',
    },
    {
      name: 'Productivity',
      applications:
        'Microsoft 365, OneDrive, Teams, Google Chrome, PowerToys, 7-Zip, Zoom, and Windows App',
    },
  ];
}
