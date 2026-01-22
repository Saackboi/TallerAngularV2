import { createAction, props } from '@ngrx/store';
import type { Order } from '../models/order.model';

export const loadSavedOrder = createAction('[Orders] Load Saved Order');

export const loadSavedOrderSuccess = createAction(
  '[Orders] Load Saved Order Success',
  props<{ order: Order }>()
);

export const saveOrder = createAction('[Orders] Save Order', props<{ order: Order }>());

export const clearSavedOrder = createAction('[Orders] Clear Saved Order');
