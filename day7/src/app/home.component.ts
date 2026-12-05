import { Component } from '@angular/core';
import { ProductService } from './product.service';
import { Product } from './product';
@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  products: Product[];
  available = 0;
  discounted = 0;
  constructor(private service: ProductService) {
    this.products = service.getProducts();
    this.available = this.products.filter((p) => p.isAvailable).length;
    this.discounted = this.products.filter((p) => p.discount > 0).length;
  }
}
