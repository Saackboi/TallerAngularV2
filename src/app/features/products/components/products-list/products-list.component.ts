import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import type { Product } from '../../models/product.model';
import { loadProducts } from '../../state/products-list/products.actions';
import { selectLoading, selectProducts } from '../../state/products-list/products.selectors';
import { showAlert } from '../../../../core/state/alerts/alerts.actions';
import { addProductToCart } from '../../../../core/state/cart/cart.actions';
import { OrderFormComponent } from '../../../orders/components/order-form/order-form.component';

@Component({
  selector: 'app-products-list',
  standalone: true,
  imports: [CommonModule, OrderFormComponent],
  templateUrl: './products-list.component.html',
  styleUrls: ['./products-list.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductsListComponent implements OnInit {
  private store = inject(Store);
  products$: Observable<Product[]> = this.store.select(selectProducts);
  loading$: Observable<boolean> = this.store.select(selectLoading);

  ngOnInit(): void {
    this.store.dispatch(loadProducts());
  }

  // Despacha la acción para agregar el producto al carrito
  // + muestra una alerta de confirmación (que se cierra automáticamente)
  addToCart(product: Product): void {
    this.store.dispatch(addProductToCart({ product }));
    this.store.dispatch(showAlert({ message: `✓ "${product.nombre}" agregado al carrito` }));
  }

  // order panel removed; keep addToCart only
}
