import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { 
    path: 'home', 
    loadComponent: () => import('./components/home/home.component').then(m => m.HomeComponent)
  },
  { 
    path: 'game', 
    loadComponent: () => import('./components/game/game.component').then(m => m.GameComponent)
  },
  { 
    path: 'rules', 
    loadComponent: () => import('./components/rules/rules.component').then(m => m.RulesComponent)
  },
  { 
    path: 'ranking', 
    loadComponent: () => import('./components/ranking/ranking.component').then(m => m.RankingComponent)
  },
  { path: '**', redirectTo: '/home' }
];
