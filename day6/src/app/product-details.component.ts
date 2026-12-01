import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Product } from './models/product.model';
import { ProductService } from './services/product.service';

@Component({ selector: 'app-product-details', standalone: false, template: `
  @if (product) {<a routerLink="/products" class="back">← All products</a><article class="detail"><img [src]="product.image" [alt]="product.name"><div><p class="eyebrow">{{ product.category }}</p><h1>{{ product.name }}</h1><p>{{ product.description }}</p><p class="detail-price">&#36;{{ product.price }}</p><p>{{ product.isAvailable ? 'Available now' : 'Currently out of stock' }}</p>@if (product.discount > 0) {<p class="badge discount">{{ product.discount }}% discount</p>}</div></article>} @else {<p>Product not found.</p>}
` })
export class ProductDetailsComponent {
  private route = inject(ActivatedRoute);
  private service = inject(ProductService);
  product?: Product;
  constructor() { this.product = this.service.getProductById(Number(this.route.snapshot.paramMap.get('id'))); }
}
