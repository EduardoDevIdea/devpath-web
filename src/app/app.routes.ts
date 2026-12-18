import { Routes } from '@angular/router';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  {
    path: '',
    title: 'DevPath — Guia de Trilhas de Programação',
    loadComponent: () => import('./pages/landing/landing.component').then((m) => m.LandingComponent),
  },
  {
    path: 'home',
    title: 'DevPath — Trilhas de Aprendizado',
    loadComponent: () => import('./pages/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'login',
    title: 'Login do Usuário — DevPath',
    loadComponent: () => import('./pages/user-login/user-login.component').then((m) => m.UserLoginComponent),
  },
  {
    path: 'suporte/login',
    title: 'Login de Suporte — DevPath',
    loadComponent: () =>
      import('./pages/support-login/support-login.component').then((m) => m.SupportLoginComponent),
  },
  {
    path: 'suporte',
    title: 'Painel de Suporte — DevPath',
    canActivate: [roleGuard],
    data: { role: 'suporte' },
    loadComponent: () =>
      import('./pages/support-panel/support-panel.component').then((m) => m.SupportPanelComponent),
  },
  { path: '**', redirectTo: '' },
];
