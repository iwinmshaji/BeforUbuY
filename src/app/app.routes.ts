import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Search } from './search/search';
import { ProductView } from './product-view/product-view';
import { Compare } from './compare/compare';
import { Deals } from './deals/deals';
import { Alerts } from './alerts/alerts';
import { Login } from './login/login';
import { Register } from './register/register';
import { Pnf } from './pnf/pnf';

export const routes: Routes = [
  { path: '', component: Home, title: 'BeforeYouBuy – Check. Compare. Buy Smart.' },
  { path: 'search', component: Search, title: 'Search Products | BeforeYouBuy' },
  { path: 'products/:id', component: ProductView, title: 'Product Check | BeforeYouBuy' },
  { path: 'compare', component: Compare, title: 'Compare Products | BeforeYouBuy' },
  { path: 'deals', component: Deals, title: 'Best Deals | BeforeYouBuy' },
  { path: 'alerts', component: Alerts, title: 'Price Alerts | BeforeYouBuy' },
  { path: 'login', component: Login, title: 'Login | BeforeYouBuy' },
  { path: 'register', component: Register, title: 'Get Started | BeforeYouBuy' },
  { path: '**', component: Pnf, title: 'Page Not Found | BeforeYouBuy' },
];
