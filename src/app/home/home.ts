import { Component, inject } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ProductService } from '../services/product';

@Component({
  imports: [RouterLink, FormsModule, DecimalPipe],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  productService = inject(ProductService);
  private router = inject(Router);
  query = '';
  trending = this.productService.products.slice(0, 4);

  tools = [
    { name: 'Price Comparison', icon: 'fa-solid fa-scale-balanced', link: '/search' },
    { name: 'Product Checker', icon: 'fa-solid fa-tags', link: '/search' },
    { name: 'Warranty Checker', icon: 'fa-solid fa-shield-heart', link: '/search' },
    { name: 'Best Deals Finder', icon: 'fa-solid fa-star', link: '/deals' },
    { name: 'Compare Products', icon: 'fa-solid fa-cart-shopping', link: '/compare' },
    { name: 'Price Drop Alerts', icon: 'fa-solid fa-bell', link: '/alerts' },
  ];

  steps = [
    { icon: 'fa-solid fa-magnifying-glass', title: 'Search', text: 'Enter the product you want to check.' },
    { icon: 'fa-solid fa-chart-simple', title: 'Analyze', text: 'Get instant insights and comparison.' },
    { icon: 'fa-solid fa-circle-check', title: 'Buy Smart', text: 'Make a confident purchase.' },
  ];

  stats = [
    { icon: 'fa-solid fa-bag-shopping', value: '500K+', label: 'Smart Shoppers' },
    { icon: 'fa-solid fa-star', value: '4.8/5', label: 'User Rating' },
    { icon: 'fa-solid fa-shield-heart', value: '100%', label: 'Trusted' },
  ];

  search() {
    this.router.navigate(['/search'], { queryParams: { q: this.query.trim() || null } });
  }
}
