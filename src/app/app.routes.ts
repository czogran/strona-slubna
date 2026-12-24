import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Ania & Paweł — bierzemy ślub',
    data: { seo: 'home' },
    loadComponent: () => import('./pages/home/home').then((m) => m.HomePage),
  },
  {
    path: 'plan-wesela',
    title: 'Plan wesela — Ania & Paweł',
    data: { seo: 'plan' },
    loadComponent: () => import('./pages/wedding-plan/wedding-plan').then((m) => m.WeddingPlanPage),
  },
  {
    path: 'menu',
    title: 'Menu weselne — Ania & Paweł',
    data: { seo: 'menu' },
    loadComponent: () => import('./pages/menu/menu').then((m) => m.MenuPage),
  },
  {
    path: 'alkohole',
    title: 'Alkohole na weselu — Ania & Paweł',
    data: { seo: 'alcohols' },
    loadComponent: () => import('./pages/alcohols/alcohols').then((m) => m.AlcoholsPage),
  },
  {
    path: 'lokalizacje',
    title: 'Lokalizacje i dojazd — Ania & Paweł',
    data: { seo: 'locations' },
    loadComponent: () => import('./pages/locations/locations').then((m) => m.LocationsPage),
  },
  {
    path: 'fotobudka',
    title: 'Fotobudka — Ania & Paweł',
    data: { seo: 'photobooth' },
    loadComponent: () => import('./pages/photobooth/photobooth').then((m) => m.PhotoboothPage),
  },
  {
    path: '**',
    title: 'Nie znaleziono strony — Ania & Paweł',
    data: { seo: 'notFound' },
    loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFoundPage),
  },
];
