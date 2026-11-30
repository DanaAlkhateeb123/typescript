import { Component } from '@angular/core';
import { products } from './product-data';

@Component({
  selector: 'app-products',
  standalone: false,
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products {
  products = products;
}
