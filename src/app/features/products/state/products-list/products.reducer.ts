import { createReducer, on } from '@ngrx/store';
import { loadProducts, loadProductsSuccess, loadProductsError } from './products.actions';
import type { Product } from '../../models/product.model';

export interface ProductsState {
  products: Product[];
  loading: boolean;
}

export const initialState: ProductsState = {
  products: [],
  loading: false,
};

export const productsReducer = createReducer(
  initialState,
  on(loadProducts, (state): ProductsState => ({ ...state, loading: true })),
  on(loadProductsSuccess, (state, { products }): ProductsState => ({ ...state, products, loading: false })),
  on(loadProductsError, (state): ProductsState => ({ ...state, loading: false }))
);
