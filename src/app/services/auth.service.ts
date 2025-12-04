import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap, throwError, catchError } from 'rxjs';

export interface User {
  id: string;
  email: string;
  name: string;
  password?: string; // Store hashed in production
  role?: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  
  // Signals for auth state management
  private userSignal = signal<User | null>(null);
  private tokenSignal = signal<string | null>(this.getStoredToken());
  private loadingSignal = signal<boolean>(false);
  private errorSignal = signal<string | null>(null);
  private registeredUsers = signal<User[]>(this.getStoredUsers());
  
  // Computed signals for reactive UI
  isAuthenticated = computed(() => !!this.tokenSignal());
  currentUser = computed(() => this.userSignal());
  isLoading = computed(() => this.loadingSignal());
  error = computed(() => this.errorSignal());
  
  constructor() {
    this.initializeAuthState();
  }
  
  /**
   * Initialize auth state from localStorage
   */
  private initializeAuthState(): void {
    const storedUser = this.getStoredUser();
    if (storedUser && this.tokenSignal()) {
      this.userSignal.set(storedUser);
    }
  }
  
  /**
   * Mock login - in production, call your backend API
   */
  login(email: string, password: string): Observable<AuthResponse> {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);
    
    // Mock authentication - replace with real API call
    return new Observable<AuthResponse>(observer => {
      setTimeout(() => {
        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const isValidEmail = emailRegex.test(email);
        const isValidPassword = password && password.length >= 6;
        
        if (!isValidEmail) {
          this.loadingSignal.set(false);
          this.errorSignal.set('Please enter a valid email address');
          observer.error({ message: 'Invalid email format' });
          return;
        }
        
        if (!isValidPassword) {
          this.loadingSignal.set(false);
          this.errorSignal.set('Password must be at least 6 characters');
          observer.error({ message: 'Invalid password' });
          return;
        }
        
        // Check if user exists in registered users
        const registeredUser = this.registeredUsers().find(u => u.email === email);
        
        if (!registeredUser) {
          this.loadingSignal.set(false);
          this.errorSignal.set('User not found. Please sign up first.');
          observer.error({ message: 'User not registered' });
          return;
        }
        
        // Check if password matches
        if (registeredUser.password !== password) {
          this.loadingSignal.set(false);
          this.errorSignal.set('Invalid email or password');
          observer.error({ message: 'Invalid password' });
          return;
        }
        
        // Login successful
        const mockToken = 'mock-jwt-token-' + Date.now();
        const response: AuthResponse = {
          token: mockToken,
          user: {
            id: registeredUser.id,
            email: registeredUser.email,
            name: registeredUser.name,
            role: 'user'
          }
        };

        // update signals and storage
        this.tokenSignal.set(response.token);
        this.userSignal.set(response.user);
        this.storeToken(response.token);
        this.storeUser(response.user);
        this.loadingSignal.set(false);

        observer.next(response);
        observer.complete();
      }, 800);
    });
  }
  
  /**
   * Mock signup - in production, call your backend API
   */
  signup(email: string, password: string, name: string): Observable<AuthResponse> {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);
    
    return new Observable<AuthResponse>(observer => {
      setTimeout(() => {
        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const isValidEmail = emailRegex.test(email);
        const isValidPassword = password && password.length >= 6;
        const isValidName = name && name.trim().length > 0;
        
        if (!isValidEmail) {
          this.loadingSignal.set(false);
          this.errorSignal.set('Please enter a valid email address');
          observer.error({ message: 'Invalid email' });
          return;
        }
        
        if (!isValidPassword) {
          this.loadingSignal.set(false);
          this.errorSignal.set('Password must be at least 6 characters');
          observer.error({ message: 'Invalid password' });
          return;
        }
        
        if (!isValidName) {
          this.loadingSignal.set(false);
          this.errorSignal.set('Please enter a valid name');
          observer.error({ message: 'Invalid name' });
          return;
        }
        
        // Check if user already exists
        const existingUser = this.registeredUsers().find(u => u.email === email);
        if (existingUser) {
          this.loadingSignal.set(false);
          this.errorSignal.set('Email already registered. Please log in.');
          observer.error({ message: 'Email already exists' });
          return;
        }
        
        // Create new user
        const newUser: User = {
          id: Date.now().toString(),
          email,
          name,
          password, // In production, this should be hashed
          role: 'user'
        };

        // Add to registered users
        const updatedUsers = [...this.registeredUsers(), newUser];
        this.registeredUsers.set(updatedUsers);
        this.storeUsers(updatedUsers);

        const mockToken = 'mock-jwt-token-' + Date.now();
        const response: AuthResponse = {
          token: mockToken,
          user: {
            id: newUser.id,
            email: newUser.email,
            name: newUser.name,
            role: 'user'
          }
        };

        // update signals and storage
        this.tokenSignal.set(response.token);
        this.userSignal.set(response.user);
        this.storeToken(response.token);
        this.storeUser(response.user);
        this.loadingSignal.set(false);

        observer.next(response);
        observer.complete();
      }, 800);
    });
  }
  
  /**
   * Logout user and clear auth state
   */
  logout(): void {
    this.tokenSignal.set(null);
    this.userSignal.set(null);
    this.errorSignal.set(null);
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_user');
  }
  
  /**
   * Get current authentication token
   */
  getToken(): string | null {
    return this.tokenSignal();
  }
  
  /**
   * Check if user is authenticated
   */
  getAuthStatus(): boolean {
    return this.isAuthenticated();
  }
  
  private getStoredToken(): string | null {
    if (typeof localStorage !== 'undefined') {
      return localStorage.getItem('auth_token');
    }
    return null;
  }
  
  private storeToken(token: string): void {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('auth_token', token);
    }
  }
  
  private getStoredUser(): User | null {
    if (typeof localStorage !== 'undefined') {
      const user = localStorage.getItem('auth_user');
      return user ? JSON.parse(user) : null;
    }
    return null;
  }
  
  private storeUser(user: User): void {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('auth_user', JSON.stringify(user));
    }
  }

  private getStoredUsers(): User[] {
    if (typeof localStorage !== 'undefined') {
      const users = localStorage.getItem('registered_users');
      return users ? JSON.parse(users) : [];
    }
    return [];
  }

  private storeUsers(users: User[]): void {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('registered_users', JSON.stringify(users));
    }
  }
}

