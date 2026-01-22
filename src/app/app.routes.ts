import { Routes } from '@angular/router';
import { LoginComponent } from './core/auth/login/login.component';
import { ProductsListComponent } from './features/products/components/products-list/products-list.component';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'productos', component: ProductsListComponent },
  { path: '**', redirectTo: '/login' }
];
