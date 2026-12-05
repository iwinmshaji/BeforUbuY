import { Component, computed, inject } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Product, ProductService } from '../services/product';

@Component({
  imports: [RouterLink, DecimalPipe],
  selector: 'app-compare',
  styleUrl: './compare.css',
  templateUrl: './compare.html',
})
export class Compare {
  productService = inject(ProductService);

  selected = computed(() =>
    this.productService.compareIds().map((id) => this.productService.getProduct(id)!),
  );

  specKeys = computed(() => [...new Set(this.selected().flatMap((p) => Object.keys(p.specs)))]);

  winners = computed(() => {
    const list = this.selected();
    if (list.length < 2) return { price: '', rating: '', verdict: '' };
    const pick = (fn: (p: Product) => number, lowest = false) =>
      list.reduce((a, b) => ((lowest ? fn(b) < fn(a) : fn(b) > fn(a)) ? b : a)).id;
    return {
      price: pick((p) => this.productService.best(p).price, true),
      rating: pick((p) => p.rating),
      verdict: pick((p) => this.productService.verdict(p).score),
    };
  });

  add(id: string) {
    if (id) this.productService.toggleCompare(id);
  }
}
