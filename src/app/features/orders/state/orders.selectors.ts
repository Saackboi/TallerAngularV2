import { createFeatureSelector, createSelector } from '@ngrx/store';
import { OrdersState, ORDERS_FEATURE_KEY } from './orders.reducer';

export const selectOrdersState = createFeatureSelector<OrdersState>(ORDERS_FEATURE_KEY);

export const selectSavedOrder = createSelector(selectOrdersState, (s) => s.savedOrder);
