import { Component } from '@angular/core';
import { Product } from './product';
import { ProductService } from './product.service';
@Component({
  selector: 'app-categories',
  standalone: false,
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.css',
})
export class CategoriesComponent {
  categories: string[];
  selected: string;
  selectedProducts: Product[] = [];
  constructor(private service: ProductService) {
    this.categories = service.getCategories();
    this.selected = this.categories[0];
    this.choose(this.selected);
  }
  choose(category: string) {
    this.selected = category;
    this.selectedProducts = this.service.getProducts().filter((p) => p.category === category);
  }
  count(category: string) {
    return this.service.getProducts().filter((p) => p.category === category).length;
  }
}
