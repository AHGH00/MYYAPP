import { Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { StateService } from '../../services/state.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="navbar">
      <div class="navbar-container">
        <div class="navbar-brand">
          <h1>🌤️ Weather App</h1>
        </div>

        @if (isAuthenticated()) {
          <nav class="navbar-nav">
            <a href="/dashboard" class="nav-link">Dashboard</a>
            <a href="/forecast" class="nav-link">Forecast</a>
            <a href="/products" class="nav-link">Shop</a>
            <a href="/settings" class="nav-link">Settings</a>
          </nav>

          <div class="navbar-actions">
            <button class="theme-toggle" (click)="toggleTheme()" title="Toggle theme">
              @if (theme() === 'light') {
                <span>🌙</span>
              } @else {
                <span>☀️</span>
              }
            </button>

            <div class="user-menu">
              <div class="user-info">
                <span class="user-name">{{ currentUser()?.name }}</span>
                <span class="user-email">{{ currentUser()?.email }}</span>
              </div>
              <button class="logout-btn" (click)="onLogout()">Logout</button>
            </div>
          </div>
        } @else {
          <nav class="navbar-nav">
            <a href="/login" class="nav-link">Login</a>
            <a href="/signup" class="nav-link btn-signup">Sign Up</a>
          </nav>
        }
      </div>
    </header>
  `,
  styles: [`
    .navbar {
      background: linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%);
      color: white;
      padding: 0;
      box-shadow: 0 2px 8px rgba(124, 58, 237, 0.2);
      position: sticky;
      top: 0;
      z-index: 100;
      min-height: 50px;
    }

    .navbar-container {
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 0 2rem;
      max-width: 100%;
      margin: 0 auto;
      height: auto;
      width: 100%;
      gap: 1rem;
      flex-wrap: nowrap;
      position: relative;
    }

    .navbar-brand h1 {
      margin: 0;
      font-size: 1.2rem;
      white-space: nowrap;
      flex-shrink: 0;
      position: absolute;
      left: 2rem;
    }

    .navbar-nav {
      display: flex;
      gap: 0rem;
      align-items: center;
      margin: 0;
      flex-wrap: nowrap;
      padding: 0.3rem 0;
    }

    .nav-link {
      color: white;
      text-decoration: none;
      font-weight: 500;
      transition: all 0.3s ease;
      padding: 0.15rem 0.25rem;
      border-radius: 2px;
      font-size: 0.6rem;
      white-space: nowrap;
      line-height: 1;
      display: inline-flex;
      align-items: center;
    }

    .nav-link:hover {
      background: rgba(255, 255, 255, 0.2);
      transform: translateY(-1px);
    }

    .nav-link.btn-signup {
      background: white;
      color: #7c3aed;
      font-weight: 600;
      margin-left: 0.25rem;
    }

    .nav-link.btn-signup:hover {
      background: rgba(255, 255, 255, 0.95);
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
    }

    .navbar-actions {
      display: flex;
      gap: 1.5rem;
      align-items: center;
      flex-shrink: 0;
      margin-left: auto;
      position: absolute;
      right: 2rem;
    }

    .theme-toggle {
      background: rgba(255, 255, 255, 0.2);
      border: none;
      color: white;
      font-size: 1.25rem;
      padding: 0.6rem 0.8rem;
      border-radius: 6px;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .theme-toggle:hover {
      background: rgba(255, 255, 255, 0.3);
      transform: scale(1.1);
    }

    .user-menu {
      display: flex;
      gap: 1rem;
      align-items: center;
      padding: 0 1rem;
      border-left: 1px solid rgba(255, 255, 255, 0.3);
    }

    .user-info {
      display: flex;
      flex-direction: column;
      text-align: right;
      min-width: 150px;
    }

    .user-name {
      font-weight: 600;
      font-size: 0.95rem;
      white-space: nowrap;
    }

    .user-email {
      font-size: 0.85rem;
      opacity: 0.8;
      white-space: nowrap;
    }

    .logout-btn {
      background: rgba(255, 255, 255, 0.2);
      color: white;
      border: 1px solid white;
      padding: 0.5rem 1rem;
      border-radius: 4px;
      cursor: pointer;
      font-weight: 600;
      transition: all 0.3s ease;
    }

    .logout-btn:hover {
      background: rgba(255, 255, 255, 0.3);
    }

    @media (highest-width: 768px) {
      .navbar-container {
        padding: 0 1rem;
      }

      .navbar-brand h1 {
        font-size: 1.25rem;
      }

      .navbar-nav {
        gap: 1rem;
      }

      .user-info {
        display: none;
      }

      .user-menu {
        border-left: none;
      }
    }
  `]
})
export class HeaderComponent {
  private authService = inject(AuthService);
  private stateService = inject(StateService);
  private router = inject(Router);

  isAuthenticated = this.authService.isAuthenticated;
  currentUser = this.authService.currentUser;
  theme = computed(() => this.stateService.getTheme());

  onLogout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  toggleTheme(): void {
    this.stateService.toggleTheme();
  }
}