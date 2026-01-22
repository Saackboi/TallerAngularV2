import { createReducer, on } from '@ngrx/store';
import { showAlert, clearAlert } from './alerts.actions';

export interface AlertsState {
  message: string | null;
}

export const initialState: AlertsState = {
  message: null,
};

export const alertsReducer = createReducer(
  initialState,
  // Mostrar alerta: guarda el mensaje
  on(showAlert, (state, { message }): AlertsState => ({
    ...state,
    message
  })),
  // Limpiar alerta: pone mensaje en null
  on(clearAlert, (state): AlertsState => ({
    ...state,
    message: null
  }))
);
