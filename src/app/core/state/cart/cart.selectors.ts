import { createFeatureSelector, createSelector } from '@ngrx/store';
import type { CartState } from './cart.reducer';

export const CART_FEATURE_KEY = 'cart';

// Selector base para acceder al estado del carrito
export const selectCartState = createFeatureSelector<CartState>(CART_FEATURE_KEY);

// Selector para obtener todos los items del carrito
export const selectCartItems = createSelector(
  selectCartState,
  (state: CartState) => state.items
);

// Selector para obtener el número total de productos en el carrito
export const selectCartCount = createSelector(
  selectCartItems,
  (items) => items.length
);

// Selector para calcular el total del carrito usando reduce
export const selectCartTotal = createSelector(
  selectCartItems,
  (items) => items.reduce((total, product) => total + product.precio, 0)
);
