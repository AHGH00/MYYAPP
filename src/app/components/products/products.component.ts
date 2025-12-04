import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService, Product } from '../../services/product.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="products-container">
      <h1>🛍️ Product Catalog</h1>
      
      <div class="filters-section">
        <div class="filter-group">
          <label>Category:</label>
          <select [(ngModel)]="selectedCategory" (change)="onCategoryChange()" class="select">
            <option value="">All Products</option>
            @for (category of categories(); track category) {
              <option [value]="category">{{ category | titlecase }}</option>
            }
          </select>
        </div>
        
        <div class="filter-group">
          <label>Search:</label>
          <input
            type="text"
            [(ngModel)]="searchQuery"
            (keyup)="onSearch()"
            class="search-input"
            placeholder="Search products..."
          />
        </div>
      </div>
      
      @if (error() && !loading()) {
        <div class="alert alert-danger">
          <strong>⚠️ Error:</strong> {{ error() }}
        </div>
      }
      
      @if (loading()) {
        <div class="loading-state">
          <div class="spinner"></div>
          <p>Loading products...</p>
        </div>
      }
      
      @if (filteredProducts().length === 0 && !loading()) {
        <div class="no-products">
          <p>No products found</p>
        </div>
      }
      
      @if (filteredProducts().length > 0 && !loading()) {
        <div class="products-grid">
          @for (product of filteredProducts(); track product.id) {
            <div class="product-card">
              <div class="product-image">
                <img [src]="product.image" [alt]="product.title" />
              </div>
              <div class="product-info">
                <h3>{{ product.title }}</h3>
                <p class="category">{{ product.category | titlecase }}</p>
                <div class="product-footer">
                  <div class="price">{{ product.price | number:'1.2-2' }}</div>
                  <button class="btn-add-cart" (click)="addToCart(product)">Add to Cart</button>
                </div>
                
                @if (product.rating) {
                  <div class="rating">
                    <span class="stars">⭐ {{ product.rating.rate }}</span>
                    <span class="count">({{ product.rating.count }} reviews)</span>
                  </div>
                }
              </div>
            </div>
          }
        </div>
      }
    </div>
  `,
  styles: [`
    .products-container {
      max-width: 1400px;
      margin: 0 auto;
      padding: 2rem;
    }
    
    h1 {
      color: #333;
      margin-bottom: 2rem;
    }
    
    .filters-section {
      display: flex;
      gap: 2rem;
      margin-bottom: 2rem;
      background: white;
      padding: 1.5rem;
      border-radius: 12px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      flex-wrap: wrap;
    }
    
    .filter-group {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }
    
    .filter-group label {
      font-weight: 600;
      color: #333;
    }
    
    .select,
    .search-input {
      padding: 0.75rem;
      border: 2px solid #e0e0e0;
      border-radius: 8px;
      font-size: 1rem;
      min-width: 200px;
    }
    
    .select:focus,
    .search-input:focus {
      outline: none;
      border-color: #000;
    }
    
    .alert {
      padding: 1rem;
      border-radius: 8px;
      margin-bottom: 2rem;
      border-left: 4px solid;
    }
    
    .alert-danger {
      background: #f8d7da;
      color: #721c24;
      border-left-color: #dc3545;
    }
    
    .loading-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 400px;
      background: white;
      border-radius: 12px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }
    
    .spinner {
      width: 50px;
      height: 50px;
      border: 4px solid #f0f0f0;
      border-top-color: #000;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
      margin-bottom: 1rem;
    }
    
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
    
    .no-products {
      background: white;
      border-radius: 12px;
      padding: 3rem;
      text-align: center;
      color: #666;
      font-size: 1.1rem;
    }
    
    .products-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      gap: 1.5rem;
    }
    
    .product-card {
      background: white;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      transition: transform 0.3s ease, box-shadow 0.3s ease;
      display: flex;
      flex-direction: column;
    }
    
    .product-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
    }
    
    .product-image {
      width: 100%;
      height: 250px;
      background: #f5f5f5;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
    }
    
    .product-image img {
      max-width: 90%;
      max-height: 90%;
      object-fit: contain;
    }
    
    .product-info {
      padding: 1.5rem;
      display: flex;
      flex-direction: column;
      flex: 1;
    }
    
    .product-info h3 {
      margin: 0 0 0.5rem 0;
      font-size: 1rem;
      color: #333;
      line-height: 1.3;
      min-height: 2.6rem;
    }
    
    .category {
      margin: 0 0 0.75rem 0;
      font-size: 0.85rem;
      color: #999;
      text-transform: uppercase;
      font-weight: 600;
    }
    
    .description {
      margin: 0 0 1rem 0;
      font-size: 0.9rem;
      color: #666;
      line-height: 1.4;
      flex: 1;
    }
    
    .product-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: auto;
      padding-top: 1rem;
      border-top: 1px solid #f0f0f0;
    }
    
    .price {
      font-size: 1.5rem;
      font-weight: 700;
      color: #000;
    }
    
    .btn-add-cart {
      padding: 0.5rem 1rem;
      background: #000;
      color: white;
      border: none;
      border-radius: 6px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      font-size: 0.9rem;
    }
    
    .btn-add-cart:hover {
      background: #333;
      transform: scale(1.05);
    }
    
    .rating {
      margin-top: 0.75rem;
      padding-top: 0.75rem;
      border-top: 1px solid #f0f0f0;
      font-size: 0.85rem;
    }
    
    .stars {
      font-weight: 600;
      color: #000;
    }
    
    .count {
      color: #999;
      margin-left: 0.5rem;
    }
    
    @media (max-width: 768px) {
      .products-container {
        padding: 1rem;
      }
      
      .filters-section {
        flex-direction: column;
        gap: 1rem;
      }
      
      .filter-group {
        width: 100%;
      }
      
      .select,
      .search-input {
        width: 100%;
        min-width: auto;
      }
      
      .products-grid {
        grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
        gap: 1rem;
      }
      
      .product-image {
        height: 150px;
      }
      
      .product-info {
        padding: 1rem;
      }
    }
  `]
})
export class ProductsComponent implements OnInit {
  private productService = inject(ProductService);
  private authService = inject(AuthService);
  
  products = signal<Product[]>([]);
  categories = signal<string[]>([]);
  selectedCategory = signal('');
  searchQuery = signal('');
  loading = signal(false);
  error = signal('');
  
  filteredProducts = computed(() => {
    const allProducts = this.products();
    const query = this.searchQuery().toLowerCase();
    
    return allProducts.filter(p => 
      p.title.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query)
    );
  });
  
  ngOnInit(): void {
    this.loadCategories();
    this.loadProducts();
  }
  
  loadCategories(): void {
    this.productService.getCategories().subscribe({
      next: (data: string[]) => {
        this.categories.set(data);
      },
      error: (err: any) => {
        console.error('Error loading categories:', err);
      }
    });
  }
  
  loadProducts(): void {
    this.loading.set(true);
    this.error.set('');
    
    this.productService.getProducts().subscribe({
      next: (data: Product[]) => {
        this.products.set(data);
        this.loading.set(false);
      },
      error: (err: any) => {
        const errorMsg = err?.message || 'Failed to load products';
        this.error.set(errorMsg);
        this.loading.set(false);
      }
    });
  }
  
  onCategoryChange(): void {
    this.loading.set(true);
    this.error.set('');
    
    const category = this.selectedCategory();
    this.productService.getProducts(category).subscribe({
      next: (data: Product[]) => {
        this.products.set(data);
        this.loading.set(false);
      },
      error: (err: any) => {
        const errorMsg = err?.message || 'Failed to load products';
        this.error.set(errorMsg);
        this.loading.set(false);
      }
    });
  }
  
  onSearch(): void {
    // Filtering is handled by computed signal
  }
  
  addToCart(product: Product): void {
    alert(`Added "${product.title}" to cart! Price: $${product.price.toFixed(2)}`);
  }
}
