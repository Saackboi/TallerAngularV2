import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { loadSavedOrder, loadSavedOrderSuccess, saveOrder } from './orders.actions';
import { tap, map, concatMap } from 'rxjs/operators';
import { of } from 'rxjs';

const STORAGE_KEY = 'saved_order_v1';

@Injectable()
export class OrdersEffects {
  loadSaved$!: any;
  saveOrder$!: any;

  constructor(private actions$: Actions) {
    this.loadSaved$ = createEffect(() =>
      this.actions$.pipe(
        ofType(loadSavedOrder),
        concatMap(() => {
          try {
            const raw = localStorage.getItem(STORAGE_KEY);
            const order = raw ? JSON.parse(raw) : { items: [], total: 0 };
            return of(loadSavedOrderSuccess({ order }));
          } catch (e) {
            return of(loadSavedOrderSuccess({ order: { items: [], total: 0 } }));
          }
        })
      )
    );

    this.saveOrder$ = createEffect(() =>
      this.actions$.pipe(
        ofType(saveOrder),
        tap(({ order }) => {
          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(order));
          } catch (e) {
            // noop
          }
        }),
        map(({ order }) => loadSavedOrderSuccess({ order }))
      )
    );
  }
}
