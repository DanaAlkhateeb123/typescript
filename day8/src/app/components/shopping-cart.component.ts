import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CartLine } from '../models/product';

@Component({
  selector: 'app-shopping-cart',
  standalone: false,
  templateUrl: './shopping-cart.component.html',
})
export class ShoppingCartComponent {
  @Input() cart: CartLine[] = [];
  @Input() total = 0;
  @Output() quantityChange = new EventEmitter<{ line: CartLine; quantity: number }>();

  discountedPrice(line: CartLine): number {
    return line.product.price * (1 - line.product.discountPercentage / 100);
  }
}
