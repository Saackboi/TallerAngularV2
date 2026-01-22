import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { selectCartCount, selectCartTotal } from '../../state/cart/cart.selectors';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
  private store = inject(Store);

  // Selector para el contador de productos en el carrito
  cartCount$: Observable<number> = this.store.select(selectCartCount);
  
  // Selector para el total del carrito (Reto Senior)
  cartTotal$: Observable<number> = this.store.select(selectCartTotal);
}
