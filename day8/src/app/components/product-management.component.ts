import { Component, Input, OnInit, inject } from '@angular/core';
import { Product } from '../models/product';
import { ProductService } from '../services/product';
import { timeout } from 'rxjs';

type ProductForm = Pick<
  Product,
  'title' | 'description' | 'price' | 'brand' | 'category' | 'stock' | 'discountPercentage' | 'thumbnail'
>;

@Component({
  selector: 'app-product-management',
  standalone: false,
  templateUrl: './product-management.component.html',
})
export class ProductManagementComponent implements OnInit {
  @Input() initialProducts: Product[] = [];
  private readonly productService = inject(ProductService);
  private readonly localUpdates = new Map<number, Product>();
  private readonly locallyDeleted = new Set<number>();
  products: Product[] = [];
  editingId: number | null = null;
  form: ProductForm = this.emptyForm();
  loading = true;
  saving = false;
  deletingId: number | null = null;
  error = '';
  message = '';

  ngOnInit(): void {
    // Reuse the catalog already fetched by the storefront so management actions are
    // available immediately while the complete management list is being refreshed.
    this.products = [...this.initialProducts];
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading = this.products.length === 0;
    this.error = '';
    this.productService.getAllProducts().pipe(timeout({ first: 15000 })).subscribe({
      next: (result) => {
        this.products = result.products
          .filter((product) => !this.locallyDeleted.has(product.id))
          .map((product) => this.localUpdates.get(product.id) ?? product);
        this.loading = false;
      },
      error: () => {
        this.error = 'Loading products took too long or the API could not be reached. Check your connection and refresh.';
        this.loading = false;
      },
    });
  }

  editProduct(product: Product): void {
    this.error = '';
    this.message = '';
    this.productService.getProduct(product.id).subscribe({
      next: (item) => {
        this.editingId = item.id;
        this.form = {
          title: item.title,
          description: item.description,
          price: item.price,
          brand: item.brand ?? '',
          category: item.category,
          stock: item.stock,
          discountPercentage: item.discountPercentage,
          thumbnail: item.thumbnail,
        };
        document.getElementById('product-editor')?.scrollIntoView({ behavior: 'smooth' });
      },
      error: () => (this.error = 'Could not retrieve this product for editing.'),
    });
  }

  saveProduct(): void {
    if (this.editingId === null || this.saving) return;
    this.saving = true;
    this.error = '';
    this.message = '';
    const id = this.editingId;
    const changes: Partial<Product> = { ...this.form };
    this.productService.updateProduct(id, changes).subscribe({
      next: (updated) => {
        // DummyJSON simulates writes; apply its response locally so the refreshed view reflects it.
        const existing = this.products.find((item) => item.id === id);
        const displayed = { ...existing, ...changes, ...updated } as Product;
        this.localUpdates.set(id, displayed);
        this.saving = false;
        this.editingId = null;
        this.message = `Product “${displayed.title}” updated successfully.`;
        this.loadProducts();
      },
      error: () => {
        this.saving = false;
        this.error = 'Could not update the product. Please try again.';
      },
    });
  }

  deleteProduct(product: Product): void {
    if (!window.confirm(`Delete “${product.title}” (ID ${product.id})? This action cannot be undone.`)) return;
    this.deletingId = product.id;
    this.error = '';
    this.message = '';
    this.productService.deleteProduct(product.id).subscribe({
      next: () => {
        this.locallyDeleted.add(product.id);
        this.products = this.products.filter((item) => item.id !== product.id);
        this.deletingId = null;
        this.message = `Product “${product.title}” deleted successfully.`;
        if (this.editingId === product.id) this.cancelEdit();
      },
      error: () => {
        this.deletingId = null;
        this.error = 'Could not delete the product. Please try again.';
      },
    });
  }

  cancelEdit(): void {
    this.editingId = null;
    this.form = this.emptyForm();
  }

  private emptyForm(): ProductForm {
    return {
      title: '', description: '', price: 0, brand: '', category: '', stock: 0,
      discountPercentage: 0, thumbnail: '',
    };
  }
}
