import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: false,
  styleUrl: './app.css',
  template: `<header class="navbar"><a class="brand" routerLink="/">ELECTRO<span>SHOP</span></a><nav><a routerLink="/">Home</a><a routerLink="/products">Products</a><a routerLink="/add-product">Add Product</a></nav></header><main class="container"><router-outlet /></main><footer>© 2026 ElectroShop · Technology for everyday life</footer>`,
})
export class App {
}
