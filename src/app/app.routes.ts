import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'home', loadComponent: () => import('./app.component').then(m => m.AppComponent) },
    {
        path: 'login',
        loadComponent: () => import('./authen/login/login.component').then(m => m.LoginComponent)
    },
    {
        path: 'product',
        loadComponent: () => import('./products/product-list/product-list.component').then(m => m.ProductListComponent)
    },
];
