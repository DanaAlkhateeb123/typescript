import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CartLine, CustomerDetails } from '../models/product';

@Component({
  selector: 'app-checkout',
  standalone: false,
  templateUrl: './checkout.component.html',
})
export class CheckoutComponent {
  @Input() cart: CartLine[] = [];
  @Input() total = 0;
  @Output() placeOrder = new EventEmitter<CustomerDetails>();

  customer: CustomerDetails = { name: '', email: '', phone: '', address: '' };
}
