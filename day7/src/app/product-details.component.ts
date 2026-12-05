import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Product } from './product';
import { ProductService } from './product.service';
@Component({
  selector: 'app-product-details',
  standalone: false,
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css',
})
export class ProductDetailsComponent {
  product?: Product;
  constructor(route: ActivatedRoute, service: ProductService) {
    this.product = service.getProduct(Number(route.snapshot.paramMap.get('id')));
  }
  get finalPrice() {
    return this.product ? this.product.price * (1 - this.product.discount) : 0;
  }
}
