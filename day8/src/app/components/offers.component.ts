import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product } from '../models/product';

@Component({
  selector: 'app-offers',
  standalone: false,
  templateUrl: './offers.component.html',
})
export class OffersComponent {
  @Input() products: Product[] = [];
  @Output() productSelected = new EventEmitter<Product>();

  discountedPrice(product: Product): number {
    return product.price * (1 - product.discountPercentage / 100);
  }
}
