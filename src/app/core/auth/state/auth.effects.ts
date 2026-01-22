import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { registerUser, registerSuccess, registerFailure } from './auth.actions';
import { AuthService } from '../auth.service';
import { concatMap, map, catchError, tap } from 'rxjs/operators';
import { of } from 'rxjs';
import { Router } from '@angular/router';

@Injectable()
export class AuthEffects {
  register$!: any;
  navigateOnSuccess$!: any;

  constructor(private actions$: Actions, private authService: AuthService, private router: Router) {
    this.register$ = createEffect(() =>
      this.actions$.pipe(
        ofType(registerUser),
        concatMap((action) => {
          const payload = { Email: action.user.email, Password: action.user.password };
          return this.authService.register(payload.Email, payload.Password).pipe(
            map((response) => registerSuccess({ response })),
            catchError((error) => of(registerFailure({ error })))
          );
        })
      )
    );

    // Navegar al login cuando el registro sea exitoso
    this.navigateOnSuccess$ = createEffect(
      () =>
        this.actions$.pipe(
          ofType(registerSuccess),
          tap(({ response }) => {
            if (response?.success) {
              this.router.navigate(['/login']);
            }
          })
        ),
      { dispatch: false }
    );
  }
}
