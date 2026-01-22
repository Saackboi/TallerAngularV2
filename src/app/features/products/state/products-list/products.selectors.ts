import { createFeatureSelector, createSelector } from '@ngrx/store';
import type { ProductsState } from './products.reducer';

export const PRODUCTS_FEATURE_KEY = 'products';

export const selectProductsState = createFeatureSelector<ProductsState>(PRODUCTS_FEATURE_KEY);

export const selectProducts = createSelector(
  selectProductsState,
  (state) => state.products
);

export const selectLoading = createSelector(
  selectProductsState,
  (state) => state.loading
);
