import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product } from '../models/product';

@Component({
  selector: 'app-product-details',
  standalone: false,
  templateUrl: './product-details.component.html',
})
export class ProductDetailsComponent {
  @Input() product!: Product;
  @Output() closed = new EventEmitter<void>();
  @Output() addToCart = new EventEmitter<Product>();

  discountedPrice(product: Product): number {
    return product.price * (1 - product.discountPercentage / 100);
  }
}
