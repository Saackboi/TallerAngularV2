import { createAction, props } from '@ngrx/store';
import type { Product } from '../../models/product.model';

// Dispara la carga de productos desde el backend (.NET)
export const loadProducts = createAction('[Products List] Load Products');

// Éxito: recibe el array de productos cargado
export const loadProductsSuccess = createAction(
  '[Products List/API] Load Products Success',
  props<{ products: Product[] }>()
);

// Error: almacena el mensaje/descripción del error para mostrar/loguear
export const loadProductsError = createAction(
  '[Products List/API] Load Products Error',
  props<{ error: string }>()
);
