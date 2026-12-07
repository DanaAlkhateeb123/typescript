import { Component, EventEmitter, Input, Output } from '@angular/core';
import { OrderConfirmation } from '../models/product';

@Component({
  selector: 'app-order-confirmation',
  standalone: false,
  templateUrl: './order-confirmation.component.html',
})
export class OrderConfirmationComponent {
  @Input() order!: OrderConfirmation;
  @Output() continueShopping = new EventEmitter<void>();

  get quantity(): number {
    return this.order.items.reduce((sum, item) => sum + item.quantity, 0);
  }
}
