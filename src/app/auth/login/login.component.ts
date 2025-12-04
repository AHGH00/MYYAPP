import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="login-container">
      <div class="login-wrapper">
        <div class="login-image">
          <div class="image-placeholder">
            <span class="weather-icon">🌤️</span>
            <h3>Weather App</h3>
            <p>Get real-time weather updates</p>
          </div>
        </div>

        <div class="login-card">
          <h2>Login</h2>

          @if (error()) {
            <div class="alert alert-danger">{{ error() }}</div>
          }

          <form [formGroup]="loginForm" (ngSubmit)="onLogin()">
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

            <button
              type="submit"
              class="btn btn-primary w-100"
              [disabled]="loginForm.invalid || isLoading()"
            >
              @if (isLoading()) {
                <span>Logging in...</span>
              } @else {
                <span>Login</span>
              }
            </button>
          </form>

          <div class="divider-text">OR</div>

          <a href="/signup" class="btn btn-secondary w-100">Create New Account</a>

          <hr />

          <div class="demo-info">
            <p><strong>Demo Credentials:</strong></p>
            <p>Email: demo&#64;example.com</p>
            <p>Password: password123</p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .login-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      background: linear-gradient(135deg, #1a1a1a 0%, #000000 100%);
      padding: 1rem;
    }

    .login-wrapper {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 2rem;
      width: 100%;
      max-width: 900px;
      align-items: center;
    }

    .login-image {
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .image-placeholder {
      background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%);
      border-radius: 12px;
      padding: 3rem 2rem;
      text-align: center;
      color: white;
      box-shadow: 0 8px 32px rgba(124, 58, 237, 0.3);
      width: 100%;
    }

    .weather-icon {
      font-size: 4rem;
      display: block;
      margin-bottom: 1rem;
    }

    .image-placeholder h3 {
      font-size: 1.8rem;
      margin: 0 0 0.5rem 0;
    }

    .image-placeholder p {
      font-size: 1rem;
      margin: 0;
      opacity: 0.9;
    }

    .login-card {
      background: white;
      padding: 2rem;
      border-radius: 8px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
      width: 100%;
    }

    h2 {
      text-align: center;
      margin-bottom: 1.5rem;
      color: #333;
      font-size: 1.5rem;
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
      box-sizing: border-box;
    }

    .form-control:focus {
      outline: none;
      border-color: #7c3aed;
      box-shadow: 0 0 0 3px rgba(124, 58, 237, 0.1);
    }

    .btn {
      padding: 0.75rem;
      border: none;
      border-radius: 4px;
      font-size: 1rem;
      cursor: pointer;
      transition: all 0.3s ease;
      width: 100%;
    }

    .btn-primary {
      background: #7c3aed;
      color: white;
      font-weight: 600;
    }

    .btn-primary:hover:not(:disabled) {
      background: #6d28d9;
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
    }

    .btn-primary:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    .btn-secondary {
      background: white;
      color: #7c3aed;
      border: 2px solid #7c3aed;
      font-weight: 600;
      margin-top: 1rem;
    }

    .btn-secondary:hover {
      background: #7c3aed;
      color: white;
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(124, 58, 237, 0.3);
    }

    .divider-text {
      text-align: center;
      margin: 1.5rem 0;
      color: #999;
      font-weight: 600;
      position: relative;
    }

    .divider-text::before {
      content: '';
      position: absolute;
      top: 50%;
      left: 0;
      right: 0;
      height: 1px;
      background: #ddd;
      z-index: 0;
    }

    .divider-text::after {
      content: 'OR';
      position: relative;
      z-index: 1;
      background: white;
      padding: 0 0.75rem;
      color: #7c3aed;
      font-weight: 600;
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

    .mt-3 {
      margin-top: 1rem;
    }

    .w-100 {
      width: 100%;
    }

    hr {
      margin: 1.5rem 0;
      border: none;
      border-top: 1px solid #eee;
    }

    .demo-info {
      background: #f0e6ff;
      padding: 1rem;
      border-radius: 4px;
      font-size: 0.875rem;
      border-left: 4px solid #7c3aed;
    }

    .demo-info p {
      margin: 0.25rem 0;
      color: #555;
    }

    .demo-info strong {
      color: #333;
    }

    .link-primary {
      color: #7c3aed;
      text-decoration: none;
      font-weight: 600;
      transition: color 0.3s ease;
    }

    .link-primary:hover {
      color: #6d28d9;
      text-decoration: underline;
    }

    @media (max-width: 768px) {
      .login-wrapper {
        grid-template-columns: 1fr;
        gap: 1rem;
      }

      .login-image {
        display: none;
      }

      .login-container {
        padding: 0.5rem;
      }

      .login-card {
        padding: 1.5rem;
      }

      .image-placeholder {
        padding: 2rem 1.5rem;
      }

      .weather-icon {
        font-size: 2.5rem;
      }

      .image-placeholder h3 {
        font-size: 1.4rem;
      }
    }
  `]
})
export class LoginComponent {
  private authService = inject(AuthService);
  private router = inject(Router);
  private fb = inject(FormBuilder);

  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  isLoading = this.authService.isLoading;
  error = this.authService.error;

  get email() {
    return this.loginForm.get('email');
  }

  get password() {
    return this.loginForm.get('password');
  }

  onLogin(): void {
    if (this.loginForm.invalid) return;

    const { email, password } = this.loginForm.value;

    this.authService.login(email!, password!).subscribe({
      next: () => {
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        console.error('Login failed:', err);
      }
    });
  }
}