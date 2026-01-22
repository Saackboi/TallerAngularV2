import { createAction, props } from '@ngrx/store';
import type { Product } from '../../../features/products/models/product.model';

// Agregar un producto al carrito desde cualquier componente
export const addProductToCart = createAction(
  '[Products Card] Add Product To Cart',
  props<{ product: Product }>()
);

// Acción para remover productos
export const removeProductFromCart = createAction(
  '[Cart] Remove Product From Cart',
  props<{ productId: number }>()
);

// Acción para limpiar el carrito
export const clearCart = createAction('[Cart] Clear Cart');
