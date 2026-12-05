import { Component, inject } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductService } from '../services/product';

@Component({
  imports: [RouterLink, DecimalPipe],
  selector: 'app-deals',
  styleUrl: './deals.css',
  templateUrl: './deals.html',
})
export class Deals {
  productService = inject(ProductService);

  // biggest discount first
  deals = this.productService.products
    .map((p) => {
      const top = p.prices.reduce((a, b) => (b.discount > a.discount ? b : a));
      const best = this.productService.best(p);
      return {
        product: p,
        top,
        best,
        drop: p.priceHistory[0] - best.price,
        lowest: best.price <= Math.min(...p.priceHistory),
      };
    })
    .sort((a, b) => b.top.discount - a.top.discount);
}
