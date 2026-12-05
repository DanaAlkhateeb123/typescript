import { Injectable } from '@angular/core';
import { Product } from './product';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private products: Product[] = [
    {
      id: 1,
      name: 'Gaming Laptop',
      description: 'Fast laptop for work and gaming.',
      price: 1000,
      category: 'Laptops',
      image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600',
      isAvailable: true,
      discount: 0.2,
    },
    {
      id: 2,
      name: 'Slim Laptop',
      description: 'Light laptop for study and travel.',
      price: 750,
      category: 'Laptops',
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600',
      isAvailable: true,
      discount: 0.1,
    },
    {
      id: 3,
      name: 'Smartphone Pro',
      description: 'A modern phone with a bright display.',
      price: 650,
      category: 'Smartphones',
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600',
      isAvailable: true,
      discount: 0.15,
    },
    {
      id: 4,
      name: 'Smartphone Lite',
      description: 'A simple phone for everyday use.',
      price: 320,
      category: 'Smartphones',
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600',
      isAvailable: false,
      discount: 0,
    },
    {
      id: 5,
      name: 'Wireless Headphones',
      description: 'Comfortable headphones with clear sound.',
      price: 120,
      category: 'Accessories',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600',
      isAvailable: true,
      discount: 0.25,
    },
    {
      id: 6,
      name: 'Smart Watch',
      description: 'Track your daily activity and notifications.',
      price: 180,
      category: 'Accessories',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600',
      isAvailable: true,
      discount: 0.05,
    },
    {
      id: 7,
      name: 'Gaming Console',
      description: 'Enjoy your favorite games at home.',
      price: 500,
      category: 'Gaming',
      image: 'https://images.unsplash.com/photo-1486572788966-cfd3df1f5b42?w=600',
      isAvailable: true,
      discount: 0.12,
    },
    {
      id: 8,
      name: 'Gaming Controller',
      description: 'Comfortable controller for long gaming sessions.',
      price: 75,
      category: 'Gaming',
      image: 'https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?w=600',
      isAvailable: false,
      discount: 0,
    },
    {
      id: 9,
      name: 'Coffee Machine',
      description: 'Make fresh coffee in just a few minutes.',
      price: 220,
      category: 'Home Appliances',
      image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600',
      isAvailable: true,
      discount: 0.18,
    },
    {
      id: 10,
      name: 'Air Fryer',
      description: 'Cook crispy meals using less oil.',
      price: 150,
      category: 'Home Appliances',
      image: 'https://images.unsplash.com/photo-1585515320310-259814833e62?w=600',
      isAvailable: true,
      discount: 0.08,
    },
    {
      id: 11,
      name: 'Bluetooth Speaker',
      description: 'Portable speaker with rich sound.',
      price: 90,
      category: 'Accessories',
      image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600',
      isAvailable: true,
      discount: 0,
    },
    {
      id: 12,
      name: 'Tablet',
      description: 'A handy screen for reading and entertainment.',
      price: 400,
      category: 'Smartphones',
      image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600',
      isAvailable: true,
      discount: 0.1,
    },
  ];

  getProducts(): Product[] {
    return this.products;
  }
  getProduct(id: number): Product | undefined {
    return this.products.find((product) => product.id === id);
  }
  getCategories(): string[] {
    return [...new Set(this.products.map((product) => product.category))];
  }
}
