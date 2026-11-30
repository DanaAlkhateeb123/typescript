export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  available: boolean;
  discount?: number;
  image: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: 'Smartphone',
    price: 299,
    category: 'Phones',
    available: true,
    discount: 10,
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 2,
    name: 'Wireless Headphones',
    price: 89,
    category: 'Accessories',
    available: true,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 3,
    name: 'Laptop',
    price: 749,
    category: 'Computers',
    available: false,
    discount: 5,
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=700&q=80',
  },
];
