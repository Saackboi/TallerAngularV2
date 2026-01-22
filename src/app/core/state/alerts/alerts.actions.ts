import { createAction, props } from '@ngrx/store';

// Mostrar una alerta con un mensaje
export const showAlert = createAction(
  '[Alerts] Show Alert',
  props<{ message: string }>()
);

// Limpiar la alerta
export const clearAlert = createAction(
  '[Alerts] Clear Alert'
);
