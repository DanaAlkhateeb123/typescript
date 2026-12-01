import { Component, inject } from '@angular/core';
import { ProductService } from './services/product.service';

@Component({ selector: 'app-home', standalone: false, template: `
  <section class="hero"><p class="eyebrow">TECH THAT FITS YOUR LIFE</p><h1>Find your next favorite.</h1><p>Shop phones, computers, audio and more.</p><a class="button" routerLink="/products">Browse products</a></section>
  <section class="overview"><strong>ELECTROSHOP OVERVIEW</strong><span>{{ counts.total }} Total Products</span><span>{{ counts.available }} Available Products</span></section>
  <section><div class="section-heading"><div><p class="eyebrow">HAND PICKED</p><h2>Featured Products</h2></div><a routerLink="/products">View all →</a></div>
    <div class="grid">@for (product of featured; track product.id) {<article class="card"><img [src]="product.image" [alt]="product.name"><div class="card-body"><p class="eyebrow">{{ product.category }}</p><h3>{{ product.name }}</h3><div class="card-foot"><strong>&#36;{{ product.price }}</strong><a [routerLink]="['/product', product.id]">View Details →</a></div></div></article>}</div>
  </section>
` })
export class HomeComponent {
  private service = inject(ProductService);
  featured = this.service.getProducts().slice(0, 3);
  counts = this.service.getProductCount();
}
