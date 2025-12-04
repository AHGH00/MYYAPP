import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StateService } from '../../services/state.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="settings-container">
      <h1>⚙️ Settings</h1>
      
      <div class="settings-card">
        <div class="setting-group">
          <label class="setting-label">
            <span class="label-text">Temperature Units</span>
            <div class="unit-toggle">
              <button 
                [class.active]="units() === 'metric'" 
                (click)="changeUnits('metric')"
                class="unit-btn">
                Celsius (°C)
              </button>
              <button 
                [class.active]="units() === 'imperial'" 
                (click)="changeUnits('imperial')"
                class="unit-btn">
                Fahrenheit (°F)
              </button>
            </div>
          </label>
        </div>

        <div class="setting-group">
          <label class="setting-label">
            <span class="label-text">Theme</span>
            <div class="theme-toggle">
              <button 
                [class.active]="theme() === 'light'" 
                (click)="changeTheme('light')"
                class="theme-btn">
                ☀️ Light
              </button>
              <button 
                [class.active]="theme() === 'dark'" 
                (click)="changeTheme('dark')"
                class="theme-btn">
                🌙 Dark
              </button>
            </div>
          </label>
        </div>

        <div class="setting-group">
          <label class="setting-label">
            <span class="label-text">Notifications</span>
            <input 
              type="checkbox" 
              [checked]="notificationsEnabled()"
              (change)="toggleNotifications()"
              class="checkbox">
            <span class="checkbox-label">Enable weather alerts</span>
          </label>
        </div>

        <div class="setting-group">
          <label class="setting-label">
            <span class="label-text">Language</span>
            <select [(ngModel)]="language" class="select">
              <option value="en">English</option>
              <option value="es">Español</option>
              <option value="fr">Français</option>
              <option value="de">Deutsch</option>
            </select>
          </label>
        </div>
      </div>

      <div class="settings-card danger-zone">
        <h3>Danger Zone</h3>
        <button (click)="clearData()" class="btn-danger">
          🗑️ Clear All Data
        </button>
        <button (click)="logout()" class="btn-logout">
          🚪 Logout
        </button>
      </div>

      <div class="settings-info">
        <h3>About</h3>
        <p><strong>App Version:</strong> 1.0.0</p>
        <p><strong>Last Updated:</strong> December 2024</p>
        <p><strong>APIs:</strong> OpenWeatherMap, FakeStore API</p>
      </div>
    </div>
  `,
  styles: [`
    .settings-container {
      max-width: 800px;
      margin: 0 auto;
      padding: 2rem;
    }

    h1 {
      color: #333;
      margin-bottom: 2rem;
      font-size: 2rem;
    }

    h3 {
      color: #333;
      margin-bottom: 1.5rem;
      margin-top: 0;
    }

    .settings-card {
      background: white;
      border-radius: 12px;
      padding: 2rem;
      margin-bottom: 1.5rem;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }

    .settings-card.danger-zone {
      border-left: 4px solid #dc3545;
    }

    .setting-group {
      margin-bottom: 2rem;
      padding-bottom: 2rem;
      border-bottom: 1px solid #f0f0f0;
    }

    .setting-group:last-child {
      margin-bottom: 0;
      padding-bottom: 0;
      border-bottom: none;
    }

    .setting-label {
      display: block;
      font-weight: 600;
      color: #333;
      margin-bottom: 0.75rem;
      cursor: pointer;
    }

    .label-text {
      display: block;
      margin-bottom: 0.75rem;
    }

    .unit-toggle,
    .theme-toggle {
      display: flex;
      gap: 1rem;
    }

    .unit-btn,
    .theme-btn {
      flex: 1;
      padding: 0.75rem 1rem;
      border: 2px solid #e0e0e0;
      background: white;
      border-radius: 8px;
      cursor: pointer;
      font-weight: 600;
      color: #666;
      transition: all 0.3s ease;
    }

    .unit-btn:hover,
    .theme-btn:hover {
      border-color: #000;
    }

    .unit-btn.active,
    .theme-btn.active {
      background: #000;
      color: white;
      border-color: #000;
    }

    .select {
      width: 100%;
      padding: 0.75rem;
      border: 2px solid #e0e0e0;
      border-radius: 8px;
      font-size: 1rem;
      cursor: pointer;
      background: white;
    }

    .select:focus {
      outline: none;
      border-color: #000;
    }

    .checkbox {
      margin-right: 0.75rem;
      cursor: pointer;
      width: 18px;
      height: 18px;
    }

    .checkbox-label {
      font-weight: 400;
      color: #666;
    }

    .btn-danger,
    .btn-logout {
      display: block;
      width: 100%;
      padding: 0.75rem 1.5rem;
      margin-bottom: 1rem;
      border: none;
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      font-size: 1rem;
    }

    .btn-danger {
      background: #dc3545;
      color: white;
    }

    .btn-danger:hover {
      background: #c82333;
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(220, 53, 69, 0.3);
    }

    .btn-logout {
      background: #6c757d;
      color: white;
    }

    .btn-logout:hover {
      background: #5a6268;
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(108, 117, 125, 0.3);
    }

    .settings-info {
      background: #f8f9fa;
      border-radius: 12px;
      padding: 1.5rem;
      border-left: 4px solid #007bff;
    }

    .settings-info p {
      margin: 0.75rem 0;
      color: #666;
    }

    @media (max-width: 768px) {
      .settings-container {
        padding: 1rem;
      }

      .settings-card {
        padding: 1.5rem;
      }

      .unit-toggle,
      .theme-toggle {
        flex-direction: column;
      }

      .unit-btn,
      .theme-btn {
        width: 100%;
      }
    }
  `]
})
export class SettingsComponent {
  private stateService = inject(StateService);
  private authService = inject(AuthService);

  units = signal<'metric' | 'imperial'>('imperial');
  theme = signal<'light' | 'dark'>('dark');
  notificationsEnabled = signal(true);
  language = signal('en');

  changeUnits(unit: 'metric' | 'imperial'): void {
    this.units.set(unit);
    // Persist to state service
  }

  changeTheme(newTheme: 'light' | 'dark'): void {
    this.theme.set(newTheme);
    // Apply theme globally
    document.body.className = newTheme === 'dark' ? 'dark-theme' : 'light-theme';
  }

  toggleNotifications(): void {
    this.notificationsEnabled.set(!this.notificationsEnabled());
  }

  clearData(): void {
    if (confirm('Are you sure you want to clear all data? This action cannot be undone.')) {
      localStorage.clear();
      alert('All data cleared successfully');
    }
  }

  logout(): void {
    if (confirm('Are you sure you want to logout?')) {
      this.authService.logout();
      // Navigation will be handled by auth guard
    }
  }
}
