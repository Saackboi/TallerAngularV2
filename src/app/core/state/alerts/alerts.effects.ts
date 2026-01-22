import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { showAlert, clearAlert } from './alerts.actions';
import { switchMap, delay, map, of } from 'rxjs';

@Injectable()
export class AlertsEffects {
  private actions$ = inject(Actions);

  // Efecto que auto-limpia la alerta después de 5 segundos
  // El switchMap garantiza que si se despacha showAlert nuevamente,
  // se cancela el efecto anterior y comienza uno nuevo (reinicio)
  showAlert$ = createEffect(() =>
    this.actions$.pipe(
      ofType(showAlert),
      switchMap(() =>
        // Espera 5 segundos con delay() de RxJS y luego despacha clearAlert
        of(null).pipe(
          delay(5000),
          map(() => clearAlert())
        )
      )
    )
  );
}
