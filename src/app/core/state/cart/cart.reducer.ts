import { createReducer, on } from '@ngrx/store';
import { addProductToCart, removeProductFromCart, clearCart } from './cart.actions';
import type { Product } from '../../../features/products/models/product.model';

export interface CartState {
  items: Product[];
}

export const initialState: CartState = {
  items: [],
};

export const cartReducer = createReducer(
  initialState,
  // Agregar producto al carrito manteniendo inmutabilidad con spread operator
  on(addProductToCart, (state, { product }): CartState => ({
    ...state,
    items: [...state.items, product]
  })),
  // Remover producto del carrito por ID
  on(removeProductFromCart, (state, { productId }): CartState => ({
    ...state,
    items: state.items.filter(item => item.id !== productId)
  })),
  // Limpiar todos los productos del carrito
  on(clearCart, (): CartState => initialState)
);
