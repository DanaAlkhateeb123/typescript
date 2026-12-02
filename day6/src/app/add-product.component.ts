import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from './models/product.model';
import { ProductService } from './services/product.service';

@Component({ selector: 'app-add-product', standalone: false, template: `
  <div class="form-wrap"><p class="eyebrow">{{ isEditing ? 'UPDATE THE COLLECTION' : 'EXPAND THE COLLECTION' }}</p><h1>{{ isEditing ? 'Edit product' : 'Add a product' }}</h1><form (ngSubmit)="saveProduct()">
    <label>Product name<input name="name" [(ngModel)]="name" required></label>
    <label>Description<textarea name="description" [(ngModel)]="description" required></textarea></label>
    <div class="form-row"><label>Price<input name="price" type="number" min="0" [(ngModel)]="price" required></label><label>Category<input name="category" [(ngModel)]="category" required></label></div>
    <label>Image URL<input name="image" [(ngModel)]="image" required></label>
    <div class="form-row"><label>Discount (%)<input name="discount" type="number" min="0" [(ngModel)]="discount"></label><label class="check"><input name="isAvailable" type="checkbox" [(ngModel)]="isAvailable"> Available</label></div>
    <button class="button" type="submit">{{ isEditing ? 'Update product' : 'Save product' }}</button>
  </form></div>
` })
export class AddProductComponent {
  private service = inject(ProductService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private productId?: number;
  isEditing = false;
  name = ''; description = ''; price = 0; category = ''; image = ''; isAvailable = true; discount = 0;
  constructor() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id !== null) {
      this.productId = Number(id);
      const product = this.service.getProductById(this.productId);
      if (product) {
        this.isEditing = true;
        this.name = product.name; this.description = product.description; this.price = product.price;
        this.category = product.category; this.image = product.image; this.isAvailable = product.isAvailable;
        this.discount = product.discount;
      } else {
        this.router.navigate(['/products']);
      }
    }
  }
  saveProduct(): void {
    const product: Product = { id: this.productId ?? Date.now(), name: this.name, description: this.description, price: this.price, category: this.category, image: this.image, isAvailable: this.isAvailable, discount: this.discount };
    if (this.isEditing && this.productId !== undefined) this.service.updateProduct(this.productId, product);
    else this.service.addProduct(product);
    this.router.navigate(['/products']);
  }
}
