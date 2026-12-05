import { Component, computed, inject } from '@angular/core';
import { DecimalPipe, KeyValuePipe } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { ProductService } from '../services/product';

@Component({
  imports: [RouterLink, DecimalPipe, KeyValuePipe],
  selector: 'app-product-view',
  styleUrl: './product-view.css',
  templateUrl: './product-view.html',
})
export class ProductView {
  productService = inject(ProductService);
  private id = toSignal(inject(ActivatedRoute).paramMap.pipe(map((p) => p.get('id') || '')));

  product = computed(() => this.productService.getProduct(this.id()!));
  alert = computed(() => this.productService.alerts().find((a) => a.id === this.id()));
  alertMessage = '';
  noSort = () => 0; // keep specs in the order they are written

  // bar heights for the 6-month price chart, scaled between 40% and 100%
  history = computed(() => {
    const h = this.product()?.priceHistory || [];
    const min = Math.min(...h);
    const max = Math.max(...h);
    return h.map((price, i) => ({
      month: this.productService.months[i],
      price,
      height: max === min ? 100 : 40 + ((price - min) / (max - min)) * 60,
    }));
  });

  saveAlert(value: string) {
    const target = Number(value);
    const p = this.product()!;
    if (!target || target <= 0) {
      this.alertMessage = 'Enter a valid target price.';
      return;
    }
    this.productService.setAlert(p.id, target);
    this.alertMessage =
      target >= this.productService.best(p).price
        ? 'Good news: the price is already at or below your target!'
        : 'Alert saved. Check your Price Alerts page for drops.';
  }
}
