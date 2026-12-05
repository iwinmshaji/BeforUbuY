import { Component, computed, inject } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProductService } from '../services/product';

@Component({
  imports: [RouterLink, DecimalPipe],
  selector: 'app-search',
  styleUrl: './search.css',
  templateUrl: './search.html',
})
export class Search {
  productService = inject(ProductService);
  private router = inject(Router);
  private params = toSignal(inject(ActivatedRoute).queryParamMap);

  query = computed(() => this.params()?.get('q') || '');
  category = computed(() => this.params()?.get('cat') || 'All');
  categories = ['All', ...this.productService.categories];
  results = computed(() => this.productService.search(this.query(), this.category()));

  // keeps the search in the URL so results can be shared / refreshed
  update(q: string, cat: string) {
    this.router.navigate([], {
      queryParams: { q: q.trim() || null, cat: cat === 'All' ? null : cat },
      replaceUrl: true,
    });
  }
}
