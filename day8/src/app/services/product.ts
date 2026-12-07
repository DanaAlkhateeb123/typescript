import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {
  CartProduct,
  OrderRequest,
  OrderResponse,
  Product,
  ProductsResponse,
} from '../models/product';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private http = inject(HttpClient);

  private readonly apiUrl = 'https://dummyjson.com';
  private readonly productsUrl = `${this.apiUrl}/products`;

  getProducts(category?: string) {
    const url = category
      ? `${this.productsUrl}/category/${encodeURIComponent(category)}`
      : `${this.productsUrl}/category/smartphones`;
    return this.http.get<ProductsResponse>(url);
  }

  getProduct(id: number) {
    return this.http.get<Product>(`${this.productsUrl}/${id}`);
  }

  updateProduct(id: number, product: Partial<Product>) {
    return this.http.put<Product>(`${this.productsUrl}/${id}`, product);
  }

  deleteProduct(id: number) {
    return this.http.delete<Product>(`${this.productsUrl}/${id}`);
  }

  getCategories() {
    return this.http.get<string[]>(`${this.productsUrl}/category-list`);
  }

  getAllProducts() {
    return this.http.get<ProductsResponse>(`${this.productsUrl}?limit=194`);
  }

  submitOrder(products: CartProduct[], customer: OrderRequest['customer'], totalPrice: number) {
    const order: OrderRequest = { userId: 1, products, customer, totalPrice };
    return this.http.post<OrderResponse>(`${this.apiUrl}/carts/add`, order);
  }
}
