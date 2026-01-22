import { CommonModule } from '@angular/common';
import { Component, Input, OnInit, ChangeDetectionStrategy, inject, OnDestroy } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormArray, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Subscription } from 'rxjs';
import { loadSavedOrder, saveOrder } from '../../state/orders.actions';
import { selectSavedOrder } from '../../state/orders.selectors';
import type { Product } from '../../../products/models/product.model';

@Component({
  selector: 'app-order-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './order-form.component.html',
  styleUrls: ['./order-form.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class OrderFormComponent implements OnInit, OnDestroy {
  @Input() products: Product[] = [];

  private store = inject(Store);
  private fb = new FormBuilder();
  form = this.fb.group({ items: this.fb.array([]) });
  subs = new Subscription();
  total = 0;
  private suppressSave = false;

  ngOnInit(): void {
    this.store.dispatch(loadSavedOrder());

    this.subs.add(
      this.form.valueChanges.subscribe((val) => {
        if (this.suppressSave) return;
        const items = (val.items || []).map((i: any) => ({
          ...i,
          precio: Number(i.precio) || 0,
          cantidad: Number(i.cantidad) || 0
        }));
        const total = items.reduce((s: number, it: any) => s + it.precio * it.cantidad, 0);
        this.total = total;
        this.store.dispatch(saveOrder({ order: { items, total } }));
      })
    );

    // Senior: precargar desde store/localStorage al FormArray
    this.subs.add(
      this.store.select(selectSavedOrder).subscribe((order) => {
        if (!order || !order.items) return;
        this.suppressSave = true;
        this.items.clear();
        order.items.forEach((it) => {
          this.items.push(
            this.fb.group({
              productId: [it.productId],
              nombre: [it.nombre],
              precio: [it.precio, Validators.required],
              cantidad: [it.cantidad, Validators.required]
            })
          );
        });
        this.total = order.total || 0;
        this.suppressSave = false;
      })
    );
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  get items(): FormArray {
    return this.form.get('items') as FormArray;
  }

  addEmptyItem() {
    this.items.push(this.fb.group({ productId: [null], nombre: [''], precio: [0, Validators.required], cantidad: [1, Validators.required] }));
  }

  addProduct(product: Product) {
    this.upsertProduct(product);
  }

  addSelectedProduct(value: string | number | null) {
    const id = Number(value);
    if (!id) return;
    const p = this.products.find((x) => x.id === id);
    if (p) this.upsertProduct(p);
  }

  private upsertProduct(product: Product) {
    const existingIndex = this.items.controls.findIndex((ctrl) => ctrl.value.productId === product.id);

    if (existingIndex >= 0) {
      const qtyCtrl = this.items.at(existingIndex).get('cantidad');
      const current = Number(qtyCtrl?.value) || 0;
      qtyCtrl?.setValue(current + 1);
      return;
    }

    this.items.push(
      this.fb.group({
        productId: [product.id],
        nombre: [product.nombre],
        precio: [product.precio],
        cantidad: [1, Validators.required]
      })
    );
  }

  removeItem(i: number) {
    this.items.removeAt(i);
  }
}
