import { Routes } from '@angular/router';

// Тут імпортуйте компоненти (ми їх створимо пізніше)

export const routes: Routes = [
  { path: '', redirectTo: '/films', pathMatch: 'full' },
  { path: 'films', loadComponent: () => import('./components/film-list/film-list.component').then(m => m.FilmListComponent) },
  { path: 'films/:id', loadComponent: () => import('./components/film-detail/film-detail.component').then(m => m.FilmDetailComponent) },
  { path: 'add-film', loadComponent: () => import('./components/film-form/film-form.component').then(m => m.FilmFormComponent) },
  { path: 'edit-film/:id', loadComponent: () => import('./components/film-form/film-form.component').then(m => m.FilmFormComponent) },
  { path: 'login', loadComponent: () => import('./components/login/login.component').then(m => m.LoginComponent) },
  { path: 'register', loadComponent: () => import('./components/register/register.component').then(m => m.RegisterComponent) }
];
