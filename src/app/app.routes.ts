import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./home').then((module) => module.Home),
    title: 'Rogers Soft Tech | Software Engineering & Education',
    data: {
      description:
        'Rogers Soft Tech builds practical software and Runbook & Reason, a learning platform for software engineers covering fundamentals, system design and architecture.',
    },
  },
  {
    path: 'dev-tools',
    loadComponent: () => import('./dev-tools-page').then((module) => module.DevToolsPage),
    title: 'Dev Tools | Rogers Soft Tech',
    data: {
      description:
        'See examples from Dev Tools, a Windows desktop app in development for code search, API calls, load tests, capacity planning and other everyday developer tasks.',
    },
  },
  {
    path: 'workstation-provisioning',
    loadComponent: () =>
      import('./workstation-provisioning-page').then((module) => module.WorkstationProvisioningPage),
    title: 'Workstation Provisioning | Rogers Soft Tech',
    data: {
      description:
        'See how Workstation Provisioning checks a new Windows 11 PC, installs and configures its developer tools, verifies the setup, and adapts to a business.',
    },
  },
  {
    path: 'privacy',
    loadComponent: () => import('./privacy-page').then((module) => module.PrivacyPage),
    title: 'Privacy Policy | Rogers Soft Tech',
    data: { description: 'What rogers-soft-tech.com collects, why, and how to change your choice.' },
  },
  {
    path: 'terms',
    loadComponent: () => import('./terms-page').then((module) => module.TermsPage),
    title: 'Terms of Use | Rogers Soft Tech',
    data: { description: 'The terms for using rogers-soft-tech.com and the products it links to.' },
  },
  {
    path: 'home',
    pathMatch: 'full',
    redirectTo: '',
  },
];
