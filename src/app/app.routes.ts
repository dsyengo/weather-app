import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/weather-dashboard/weather-dashboard'),
    title: 'Weather dahsboard',
  },
  { path: '**', redirectTo: '' },
];
