import { Component, inject } from '@angular/core';
import { Product } from './models/product.model';
import { ProductService } from './services/product.service';

@Component({ selector: 'app-products', standalone: false, template: `
  <div class="section-heading"><div><p class="eyebrow">THE COLLECTION</p><h1>All Products</h1></div><a class="button" routerLink="/add-product">＋ Add product</a></div>
  <div class="grid">@for (product of products; track product.id) {<article class="card"><img [src]="product.image" [alt]="product.name"><div class="card-body"><div class="badges">@if (product.isAvailable) {<span class="badge available">Available</span>} @else {<span class="badge unavailable">Out of stock</span>} @if (product.discount > 0) {<span class="badge discount">{{ product.discount }}% OFF</span>}</div><p class="eyebrow">{{ product.category }}</p><h3>{{ product.name }}</h3><p>{{ product.description }}</p><div class="card-foot"><strong>&#36;{{ product.price }}</strong><a [routerLink]="['/product', product.id]">Details →</a></div><div class="card-actions"><a class="button" [routerLink]="['/edit-product', product.id]">Edit</a><button class="delete" (click)="deleteProduct(product.id)">Delete</button></div></div></article>} @empty {<p>No products yet.</p>}</div>
` })
export class ProductsComponent {
  private service = inject(ProductService);
  products: Product[] = [];
  constructor() { this.loadProducts(); }
  loadProducts(): void { this.service.getProductsObservable().subscribe(products => this.products = products); }
  deleteProduct(id: number): void { this.service.deleteProduct(id); this.loadProducts(); }
}
