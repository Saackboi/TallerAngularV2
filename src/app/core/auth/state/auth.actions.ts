import { createAction, props } from '@ngrx/store';

// Action dispatched from UI with the form value (email, password)
export const registerUser = createAction(
  '[Auth] Register User',
  props<{ user: { email: string; password: string } }>()
);

export const registerSuccess = createAction(
  '[Auth] Register Success',
  props<{ response: any }>()
);

export const registerFailure = createAction(
  '[Auth] Register Failure',
  props<{ error: any }>()
);
