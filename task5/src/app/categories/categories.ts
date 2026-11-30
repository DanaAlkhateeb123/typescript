import { Component, OnInit } from '@angular/core';
import { products } from '../products/product-data';

@Component({
  selector: 'app-categories',
  standalone: false,
  styleUrl: './categories.css',
  templateUrl: './categories.html',
})
export class Categories implements OnInit {
  categories: { name: string; productCount: number }[] = [];
  loading = true;

  ngOnInit(): void {
    Promise.resolve().then(() => {
      this.categories = [...new Set(products.map(product => product.category))].map(name => ({
        name,
        productCount: products.filter(product => product.category === name).length,
      }));
      this.loading = false;
    });
  }
}
