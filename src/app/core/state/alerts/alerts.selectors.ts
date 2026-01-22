import { createFeatureSelector, createSelector } from '@ngrx/store';
import type { AlertsState } from './alerts.reducer';

export const ALERTS_FEATURE_KEY = 'alerts';

// Selector base para acceder al estado de alertas
export const selectAlertsState = createFeatureSelector<AlertsState>(ALERTS_FEATURE_KEY);

// Selector para obtener el mensaje de la alerta
export const selectAlertMessage = createSelector(
  selectAlertsState,
  (state: AlertsState) => state.message
);
