import { Component, computed, inject } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../services/auth';
import { ProductService } from '../services/product';

@Component({
  imports: [RouterLink, DecimalPipe],
  selector: 'app-alerts',
  styleUrl: './alerts.css',
  templateUrl: './alerts.html',
})
export class Alerts {
  auth = inject(AuthService);
  productService = inject(ProductService);

  list = computed(() =>
    this.productService.alerts().flatMap((a) => {
      const product = this.productService.getProduct(a.id);
      if (!product) return [];
      const current = this.productService.best(product).price;
      return [{ ...a, product, current, dropped: current <= a.target, gap: current - a.target }];
    }),
  );
}
