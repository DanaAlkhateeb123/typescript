import { Component, OnInit, inject } from '@angular/core';
import { ProductService } from './services/product';
import { CartLine, CustomerDetails, OrderConfirmation, Product } from './models/product';

@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.html',
})
export class App implements OnInit {
  private readonly electronicsCategories = new Set([
    'laptops',
    'smartphones',
    'tablets',
    'mobile-accessories',
  ]);
  private productsApi = inject(ProductService);
  products: Product[] = [];
  categories: string[] = [];
  selectedCategory = 'all';
  selectedProduct: Product | null = null;
  cart: CartLine[] = [];
  loading = true;
  error = '';
  message = '';
  order: OrderConfirmation | null = null;
  managementMode = false;

  ngOnInit(): void {
    this.productsApi.getCategories().subscribe({
      next: (categories) => {
        this.categories = categories.filter((category) => this.electronicsCategories.has(category));
        this.loadProducts();
      },
      error: () => {
        this.error =
          'Could not connect to the product catalog. Check your internet connection and reload the page.';
        this.loading = false;
      },
    });
  }

  loadProducts(): void {
    this.loading = true;
    this.error = '';
    const request =
      this.selectedCategory === 'all'
        ? this.productsApi.getAllProducts()
        : this.productsApi.getProducts(this.selectedCategory);
    request.subscribe({
      next: (result) => {
        this.products = result.products.filter((product) =>
          this.electronicsCategories.has(product.category),
        );
        this.loading = false;
      },
      error: () => {
        this.error = 'Could not load products from DummyJSON.';
        this.loading = false;
      },
    });
  }

  chooseCategory(category: string): void {
    this.selectedCategory = category;
    this.selectedProduct = null;
    this.loadProducts();
  }
  openProduct(product: Product): void {
    this.productsApi.getProduct(product.id).subscribe({
      next: (item) => (this.selectedProduct = item),
      error: () => (this.error = 'Could not load product details.'),
    });
  }
  get offers(): Product[] {
    return this.products.filter((product) => product.discountPercentage > 0);
  }
  get cartCount(): number {
    return this.cart.reduce((sum, line) => sum + line.quantity, 0);
  }
  get orderQuantity(): number {
    return this.order?.items.reduce((sum, line) => sum + line.quantity, 0) ?? 0;
  }
  get total(): number {
    return this.cart.reduce(
      (sum, line) => sum + this.discountedPrice(line.product) * line.quantity,
      0,
    );
  }
  discountedPrice(product: Product): number {
    return product.price * (1 - product.discountPercentage / 100);
  }

  addToCart(product: Product): void {
    const line = this.cart.find((item) => item.product.id === product.id);
    if (line) line.quantity += 1;
    else this.cart.push({ product, quantity: 1 });
    this.message = `${product.title} added to cart`;
    setTimeout(() => (this.message = ''), 2500);
  }
  changeQuantity(line: CartLine, quantity: number): void {
    if (quantity < 1) this.cart = this.cart.filter((item) => item !== line);
    else line.quantity = quantity;
  }
  placeOrder(customer: CustomerDetails): void {
    if (
      !this.cart.length ||
      !customer.name.trim() ||
      !customer.email.trim() ||
      !customer.phone.trim() ||
      !customer.address.trim()
    )
      return;
    const items = this.cart.map((line) => ({ ...line }));
    const total = this.total;
    this.productsApi
      .submitOrder(
        items.map((line) => ({ id: line.product.id, quantity: line.quantity })),
        customer,
        total,
      )
      .subscribe({
        next: (response) => {
          this.order = {
            id: response.id,
            name: customer.name,
            address: customer.address,
            total,
            items,
          };
          this.cart = [];
          this.selectedProduct = null;
          window.scrollTo({ top: 0, behavior: 'smooth' });
        },
        error: () =>
          (this.error = 'Could not submit the order. Check your connection and try again.'),
      });
  }
  goTo(section: string): void {
    if (section === 'management') {
      this.managementMode = true;
      return;
    }
    this.managementMode = false;
    document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
  }

  startShopping(): void {
    this.order = null;
    this.goTo('catalog');
  }
}
