import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private products: Product[] = [
    { id: 1, name: 'Smartphone X', description: 'Fast smartphone with a clear display.', price: 699, category: 'Phones', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=700', isAvailable: true, discount: 10 },
    { id: 2, name: 'Wireless Headphones', description: 'Comfortable headphones with rich sound.', price: 129, category: 'Audio', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700', isAvailable: true, discount: 0 },
    { id: 3, name: 'Laptop Pro', description: 'A reliable laptop for work and study.', price: 1099, category: 'Computers', image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=700', isAvailable: true, discount: 15 },
    { id: 4, name: 'Smart Watch', description: 'Track your activity and notifications.', price: 199, category: 'Wearables', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700', isAvailable: true, discount: 5 },
    { id: 5, name: 'Bluetooth Speaker', description: 'Portable speaker for music anywhere.', price: 89, category: 'Audio', image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=700', isAvailable: false, discount: 0 },
    { id: 6, name: 'Camera HD', description: 'Capture your best moments in detail.', price: 549, category: 'Cameras', image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=700', isAvailable: true, discount: 0 },
    { id: 7, name: 'Tablet Air', description: 'A lightweight tablet with a bright screen.', price: 399, category: 'Tablets', image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=700', isAvailable: false, discount: 10 },
    { id: 8, name: 'Gaming Console', description: 'Enjoy games with smooth performance.', price: 499, category: 'Gaming', image: 'https://images.unsplash.com/photo-1486401899868-0e435ed85128?w=700', isAvailable: true, discount: 0 },
  ];

  getProducts(): Product[] { return this.products; }
  getProductsObservable(): Observable<Product[]> { return of(this.products); }
  getProductById(id: number): Product | undefined { return this.products.find(product => product.id === id); }
  addProduct(product: Product): void { this.products.push(product); }
  updateProduct(id: number, updatedProduct: Product): void {
    const index = this.products.findIndex(product => product.id === id);
    if (index !== -1) this.products[index] = updatedProduct;
  }
  deleteProduct(id: number): void { this.products = this.products.filter(product => product.id !== id); }
  getProductCount(): { total: number; available: number } {
    return { total: this.products.length, available: this.products.filter(product => product.isAvailable).length };
  }
}
