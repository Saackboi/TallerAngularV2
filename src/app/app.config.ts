import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptorsFromDi, HTTP_INTERCEPTORS } from '@angular/common/http';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { provideRouterStore } from '@ngrx/router-store';
import { productsReducer } from './features/products/state/products-list/products.reducer';
import { cartReducer } from './core/state/cart/cart.reducer';
import { alertsReducer } from './core/state/alerts/alerts.reducer';
import { ordersReducer, ORDERS_FEATURE_KEY } from './features/orders/state/orders.reducer';

import { PRODUCTS_FEATURE_KEY } from './features/products/state/products-list/products.selectors';
import { CART_FEATURE_KEY } from './core/state/cart/cart.selectors';
import { ALERTS_FEATURE_KEY } from './core/state/alerts/alerts.selectors';
import { ProductsEffects } from './features/products/state/products-list/products.effects';
import { AlertsEffects } from './core/state/alerts/alerts.effects';
import { AuthEffects } from './core/auth/state/auth.effects';
import { OrdersEffects } from './features/orders/state/orders.effects';
import { AuthInterceptor } from './core/auth/auth.interceptor';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(withInterceptorsFromDi()),
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true },
    provideStore({
      [PRODUCTS_FEATURE_KEY]: productsReducer,
      [CART_FEATURE_KEY]: cartReducer,
      [ALERTS_FEATURE_KEY]: alertsReducer,
      [ORDERS_FEATURE_KEY]: ordersReducer
    }),
    provideEffects([ProductsEffects, AlertsEffects, AuthEffects, OrdersEffects]),
    provideRouterStore(),
    provideStoreDevtools()
  ]
};
