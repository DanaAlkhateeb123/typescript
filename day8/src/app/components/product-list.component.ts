import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product } from '../models/product';

@Component({
  selector: 'app-product-list',
  standalone: false,
  templateUrl: './product-list.component.html',
})
export class ProductListComponent {
  @Input() products: Product[] = [];
  @Input() categories: string[] = [];
  @Input() selectedCategory = 'all';
  @Input() loading = false;
  @Input() error = '';
  @Output() categoryChange = new EventEmitter<string>();
  @Output() productSelected = new EventEmitter<Product>();
  @Output() addToCart = new EventEmitter<Product>();

  discountedPrice(product: Product): number {
    return product.price * (1 - product.discountPercentage / 100);
  }
}
