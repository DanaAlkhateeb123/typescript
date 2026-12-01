import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Product } from './models/product.model';
import { ProductService } from './services/product.service';

@Component({ selector: 'app-add-product', standalone: false, template: `
  <div class="form-wrap"><p class="eyebrow">EXPAND THE COLLECTION</p><h1>Add a product</h1><form (ngSubmit)="addProduct()">
    <label>Product name<input name="name" [(ngModel)]="name" required></label>
    <label>Description<textarea name="description" [(ngModel)]="description" required></textarea></label>
    <div class="form-row"><label>Price<input name="price" type="number" min="0" [(ngModel)]="price" required></label><label>Category<input name="category" [(ngModel)]="category" required></label></div>
    <label>Image URL<input name="image" [(ngModel)]="image" required></label>
    <div class="form-row"><label>Discount (%)<input name="discount" type="number" min="0" [(ngModel)]="discount"></label><label class="check"><input name="isAvailable" type="checkbox" [(ngModel)]="isAvailable"> Available</label></div>
    <button class="button" type="submit">Save product</button>
  </form></div>
` })
export class AddProductComponent {
  private service = inject(ProductService);
  private router = inject(Router);
  name = ''; description = ''; price = 0; category = ''; image = ''; isAvailable = true; discount = 0;
  addProduct(): void {
    const product: Product = { id: Date.now(), name: this.name, description: this.description, price: this.price, category: this.category, image: this.image, isAvailable: this.isAvailable, discount: this.discount };
    this.service.addProduct(product);
    this.router.navigate(['/products']);
  }
}
