export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  brand?: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  thumbnail: string;
  images?: string[];
  dimensions?: { width: number; height: number; depth: number };
  weight?: number;
  warrantyInformation?: string;
  shippingInformation?: string;
  availabilityStatus?: string;
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export interface CartProduct {
  id: number;
  quantity: number;
}
export interface CustomerDetails {
  name: string;
  email: string;
  phone: string;
  address: string;
}
export interface OrderRequest {
  userId: number;
  products: CartProduct[];
  customer: CustomerDetails;
  totalPrice: number;
}
export interface OrderResponse {
  id: number;
  products: CartProduct[];
  total: number;
  discountedTotal: number;
  userId: number;
  totalProducts: number;
  totalQuantity: number;
}
export interface CartLine {
  product: Product;
  quantity: number;
}
export interface OrderConfirmation {
  id: number;
  name: string;
  address: string;
  total: number;
  items: CartLine[];
}
