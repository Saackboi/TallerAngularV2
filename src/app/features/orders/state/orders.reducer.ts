import { createReducer, on } from '@ngrx/store';
import { loadSavedOrderSuccess, saveOrder, clearSavedOrder } from './orders.actions';
import type { Order } from '../models/order.model';

export interface OrdersState {
  savedOrder: Order | null;
}

export const ORDERS_FEATURE_KEY = 'orders';

export const initialState: OrdersState = {
  savedOrder: null
};

export const ordersReducer = createReducer(
  initialState,
  on(loadSavedOrderSuccess, (state, { order }) => ({ ...state, savedOrder: order })),
  on(saveOrder, (state, { order }) => ({ ...state, savedOrder: order })),
  on(clearSavedOrder, (state) => ({ ...state, savedOrder: null }))
);
