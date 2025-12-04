import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="signup-container">
      <div class="signup-card">
        <h2>Create Account</h2>
        
        @if (error()) {
          <div class="alert alert-danger">{{ error() }}</div>
        }
        
        <form [formGroup]="signupForm" (ngSubmit)="onSignup()">
          <div class="form-group">
            <label for="name">Full Name</label>
            <input
              type="text"
              id="name"
              class="form-control"
              formControlName="name"
              placeholder="Enter your full name"
            />
            @if (name?.invalid && name?.touched) {
              <small class="text-danger">Name is required</small>
            }
          </div>
          
          <div class="form-group">
            <label for="email">Email</label>
            <input
              type="email"
              id="email"
              class="form-control"
              formControlName="email"
              placeholder="Enter your email"
            />
            @if (email?.invalid && email?.touched) {
              <small class="text-danger">Please enter a valid email</small>
            }
          </div>
          
          <div class="form-group">
            <label for="password">Password</label>
            <input
              type="password"
              id="password"
              class="form-control"
              formControlName="password"
              placeholder="Enter your password"
            />
            @if (password?.invalid && password?.touched) {
              <small class="text-danger">Password must be at least 6 characters</small>
            }
          </div>
          
          <div class="form-group">
            <label for="confirmPassword">Confirm Password</label>
            <input
              type="password"
              id="confirmPassword"
              class="form-control"
              formControlName="confirmPassword"
              placeholder="Confirm your password"
            />
            @if (confirmPassword?.invalid && confirmPassword?.touched) {
              <small class="text-danger">Passwords must match</small>
            }
          </div>
          
          <button
            type="submit"
            class="btn btn-primary w-100"
            [disabled]="signupForm.invalid || isLoading()"
          >
            @if (isLoading()) {
              <span>Creating account...</span>
            } @else {
              <span>Sign Up</span>
            }
          </button>
        </form>
        
        <p class="text-center mt-3">
          Already have an account?
          <a href="/login" class="link-primary">Login here</a>
        </p>
      </div>
    </div>
  `,
  styles: [`
    .signup-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      background: linear-gradient(135deg, #1a1a1a 0%, #000000 100%);
    }
    
    .signup-card {
      background: white;
      padding: 2rem;
      border-radius: 8px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
      width: 100%;
      max-width: 400px;
    }
    
    h2 {
      text-align: center;
      margin-bottom: 1.5rem;
      color: #333;
    }
    
    .form-group {
      margin-bottom: 1rem;
    }
    
    .form-group label {
      display: block;
      margin-bottom: 0.5rem;
      font-weight: 600;
      color: #555;
    }
    
    .form-control {
      width: 100%;
      padding: 0.75rem;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 1rem;
    }
    
    .form-control:focus {
      outline: none;
      border-color: #667eea;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }
    
    .btn {
      padding: 0.75rem;
      border: none;
      border-radius: 4px;
      font-size: 1rem;
      cursor: pointer;
      transition: all 0.3s ease;
    }
    
    .btn-primary {
      background: #000000;
      color: white;
    }
    
    .btn-primary:hover:not(:disabled) {
      background: #5568d3;
    }
    
    .btn-primary:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
    
    .alert {
      padding: 0.75rem;
      border-radius: 4px;
      margin-bottom: 1rem;
    }
    
    .alert-danger {
      background: #f8d7da;
      color: #721c24;
      border: 1px solid #f5c6cb;
    }
    
    .text-center {
      text-align: center;
    }
    
    .text-danger {
      color: #dc3545;
      font-size: 0.875rem;
    }
    
    a {
      text-decoration: none;
      font-weight: 600;
    }
  `]
})
export class SignupComponent {
  private authService = inject(AuthService);
  private router = inject(Router);
  private fb = inject(FormBuilder);
  
  signupForm = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    confirmPassword: ['', Validators.required]
  }, { validators: this.passwordMatchValidator });
  
  isLoading = this.authService.isLoading;
  error = this.authService.error;
  
  get name() {
    return this.signupForm.get('name');
  }
  
  get email() {
    return this.signupForm.get('email');
  }
  
  get password() {
    return this.signupForm.get('password');
  }
  
  get confirmPassword() {
    return this.signupForm.get('confirmPassword');
  }
  
  private passwordMatchValidator(group: any) {
    const password = group.get('password')?.value;
    const confirmPassword = group.get('confirmPassword')?.value;
    
    return password === confirmPassword ? null : { passwordMismatch: true };
  }
  
  onSignup(): void {
    if (this.signupForm.invalid) return;
    
    const { name, email, password } = this.signupForm.value;
    
    this.authService.signup(email!, password!, name!).subscribe({
      next: () => {
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        console.error('Signup failed:', err);
      }
    });
  }
}
