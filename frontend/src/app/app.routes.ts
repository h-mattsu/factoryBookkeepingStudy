import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./pages/dashboard.component').then(m => m.DashboardComponent)
  },
  {
    path: 'learning/basics',
    loadComponent: () => import('./pages/learning-basics.component').then(m => m.LearningBasicsComponent)
  },
  {
    path: 'materials',
    loadComponent: () => import('./pages/materials.component').then(m => m.MaterialsComponent)
  },
  // TODO: 他のページのルートを追加
  {
    path: 'labors',
    redirectTo: '/dashboard' // 一時的にダッシュボードにリダイレクト
  },
  {
    path: 'overheads',
    redirectTo: '/dashboard'
  },
  {
    path: 'calculations',
    redirectTo: '/dashboard'
  },
  {
    path: 'reports/**',
    redirectTo: '/dashboard'
  },
  {
    path: 'settings',
    redirectTo: '/dashboard'
  },
  {
    path: 'help',
    redirectTo: '/dashboard'
  },
  {
    path: '**',
    redirectTo: '/dashboard'
  }
];
