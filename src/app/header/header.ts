import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../services/auth';
import { ProductService } from '../services/product';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  auth = inject(AuthService);
  productService = inject(ProductService);
  router = inject(Router);

  tools = [
    { name: 'Price Comparison', link: '/search', icon: 'fa-solid fa-scale-balanced' },
    { name: 'Product Checker', link: '/search', icon: 'fa-solid fa-tag' },
    { name: 'Compare Products', link: '/compare', icon: 'fa-solid fa-code-compare' },
    { name: 'Best Deals Finder', link: '/deals', icon: 'fa-solid fa-star' },
    { name: 'Price Drop Alerts', link: '/alerts', icon: 'fa-solid fa-bell' },
  ];

  logout() {
    this.auth.logout();
    this.router.navigateByUrl('/');
  }
}
