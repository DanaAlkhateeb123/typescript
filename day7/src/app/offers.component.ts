import { Component } from '@angular/core';
import { ProductService } from './product.service';
import { Product } from './product';
@Component({
  selector: 'app-offers',
  standalone: false,
  templateUrl: './offers.component.html',
  styleUrl: './offers.component.css',
})
export class OffersComponent {
  offers: Product[];
  constructor(private service: ProductService) {
    this.offers = service.getProducts().filter((p) => p.discount > 0);
  }
}
