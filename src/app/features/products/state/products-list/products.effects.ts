import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { ProductsService } from '../../services/products.service';
import { loadProducts, loadProductsSuccess, loadProductsError } from './products.actions';
import { catchError, map, switchMap, of } from 'rxjs';

@Injectable()
export class ProductsEffects {
  private actions$ = inject(Actions);
  private service = inject(ProductsService);

  loadProducts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(loadProducts),
      switchMap(() =>
        this.service.getProductos().pipe(
          map((products) => loadProductsSuccess({ products })),
          catchError((error) => {
            const message = (error?.message ?? 'Error cargando productos');
            return of(loadProductsError({ error: message }));
          })
        )
      )
    )
  );
}
