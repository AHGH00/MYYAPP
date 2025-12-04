import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, tap, catchError, of } from 'rxjs';

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating?: {
    rate: number;
    count: number;
  };
}

export interface Category {
  name: string;
  count: number;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private http = inject(HttpClient);
  private apiUrl = 'https://fakestoreapi.com/products';
  private categoriesUrl = 'https://fakestoreapi.com/products/categories';
  
  // Cache signals
  private productsCache = signal<Map<string, Product[]>>(new Map());
  private categoriesCache = signal<string[] | null>(null);
  
  /**
   * Get all products or filter by category
   */
  getProducts(category?: string): Observable<Product[]> {
    const cacheKey = category || 'all';
    const cached = this.productsCache().get(cacheKey);
    
    if (cached) {
      return of(cached);
    }
    
    const url = category ? `${this.apiUrl}/category/${category}` : this.apiUrl;
    
    return this.http.get<Product[]>(url).pipe(
      tap(data => {
        const newCache = new Map(this.productsCache());
        newCache.set(cacheKey, data);
        this.productsCache.set(newCache);
      }),
      catchError(error => {
        console.error('Error fetching products:', error);
        throw error;
      })
    );
  }
  
  /**
   * Get all product categories
   */
  getCategories(): Observable<string[]> {
    if (this.categoriesCache()) {
      return of(this.categoriesCache()!);
    }
    
    return this.http.get<string[]>(this.categoriesUrl).pipe(
      tap(data => {
        this.categoriesCache.set(data);
      }),
      catchError(error => {
        console.error('Error fetching categories:', error);
        throw error;
      })
    );
  }
  
  /**
   * Get a single product by ID
   */
  getProductById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/${id}`).pipe(
      catchError(error => {
        console.error('Error fetching product:', error);
        throw error;
      })
    );
  }
  
  /**
   * Search products by title
   */
  searchProducts(query: string): Observable<Product[]> {
    return this.getProducts().pipe(
      tap(products => {
        return products.filter(p => 
          p.title.toLowerCase().includes(query.toLowerCase())
        );
      })
    );
  }
  
  /**
   * Clear cache
   */
  clearCache(): void {
    this.productsCache.set(new Map());
    this.categoriesCache.set(null);
  }
}
