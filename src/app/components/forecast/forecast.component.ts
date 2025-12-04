import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WeatherService } from '../../weather.service';
import { StateService } from '../../services/state.service';
import { AuthService } from '../../services/auth.service';

interface ForecastItem {
  dt: number;
  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    pressure: number;
    humidity: number;
  };
  weather: {
    main: string;
    description: string;
    icon: string;
  }[];
  wind: {
    speed: number;
  };
  clouds: {
    all: number;
  };
}

interface ForecastData {
  list: ForecastItem[];
  city: {
    name: string;
    country: string;
  };
}

@Component({
  selector: 'app-forecast',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="forecast-container">
      <h1>5-Day Weather Forecast</h1>
      
      <div class="search-section">
        <input
          type="text"
          [(ngModel)]="city"
          (keyup.enter)="fetchForecast()"
          class="search-input"
          placeholder="Enter city name..."
        />
        <button (click)="fetchForecast()" class="btn-search">
          @if (loading()) {
            <span>Loading...</span>
          } @else {
            <span>Get Forecast</span>
          }
        </button>
      </div>
      
      @if (error() && !loading()) {
        <div class="alert alert-danger">
          <strong>⚠️ Error:</strong> {{ error() }}
        </div>
      }
      
      @if (loading()) {
        <div class="loading-state">
          <div class="spinner"></div>
          <p>Loading forecast data...</p>
        </div>
      }
      
      @if (forecast() && !loading()) {
        <div class="forecast-header">
          <h2>{{ forecast()?.city?.name }}, {{ forecast()?.city?.country }}</h2>
        </div>
        
        <div class="forecast-grid">
          @for (item of groupedForecast(); track item.date) {
            <div class="forecast-card">
              <div class="date">{{ item.date | date:'EEE, MMM d' }}</div>
              
              @for (forecast of item.forecasts; track forecast.dt) {
                <div class="forecast-item">
                  <div class="time">{{ item.date | date:'HH:mm' }}</div>
                  <div class="weather-info">
                    <div class="condition">{{ forecast.weather?.[0]?.main }}</div>
                    <div class="temp">{{ forecast.main?.temp | number:'1.0-0' }}°</div>
                  </div>
                  <div class="details">
                    <span class="detail">💧 {{ forecast.main?.humidity }}%</span>
                    <span class="detail">💨 {{ forecast.wind?.speed | number:'1.0-1' }} m/s</span>
                  </div>
                </div>
              }
            </div>
          }
        </div>
      }
    </div>
  `,
  styles: [`
    .forecast-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 2rem;
    }
    
    h1 {
      color: #333;
      margin-bottom: 2rem;
    }
    
    .search-section {
      display: flex;
      gap: 1rem;
      margin-bottom: 2rem;
      flex-wrap: wrap;
    }
    
    .search-input {
      flex: 1;
      min-width: 250px;
      padding: 0.75rem 1rem;
      border: 2px solid #e0e0e0;
      border-radius: 8px;
      font-size: 1rem;
    }
    
    .search-input:focus {
      outline: none;
      border-color: #000;
    }
    
    .btn-search {
      padding: 0.75rem 1.5rem;
      background: #000;
      color: white;
      border: none;
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
    }
    
    .btn-search:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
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
    
    .forecast-header {
      margin-bottom: 2rem;
      padding-bottom: 1rem;
      border-bottom: 2px solid #e0e0e0;
    }
    
    .forecast-header h2 {
      margin: 0;
      color: #333;
    }
    
    .forecast-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 1.5rem;
    }
    
    .forecast-card {
      background: white;
      border-radius: 12px;
      padding: 1.5rem;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      transition: transform 0.3s ease, box-shadow 0.3s ease;
    }
    
    .forecast-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
    }
    
    .date {
      font-weight: 600;
      color: #000;
      margin-bottom: 1rem;
      font-size: 1.1rem;
      border-bottom: 2px solid #f0f0f0;
      padding-bottom: 0.5rem;
    }
    
    .forecast-item {
      padding: 0.75rem 0;
      border-bottom: 1px solid #f0f0f0;
    }
    
    .forecast-item:last-child {
      border-bottom: none;
    }
    
    .time {
      font-size: 0.9rem;
      color: #666;
      margin-bottom: 0.5rem;
    }
    
    .weather-info {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 0.75rem;
    }
    
    .condition {
      font-weight: 600;
      color: #000;
    }
    
    .temp {
      font-size: 1.5rem;
      font-weight: 700;
      color: #000;
    }
    
    .details {
      display: flex;
      gap: 1rem;
      font-size: 0.85rem;
      color: #666;
    }
    
    .detail {
      flex: 1;
    }
    
    @media (max-width: 768px) {
      .forecast-container {
        padding: 1rem;
      }
      
      .search-section {
        flex-direction: column;
      }
      
      .search-input {
        min-width: 100%;
      }
      
      .btn-search {
        width: 100%;
      }
      
      .forecast-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class ForecastComponent implements OnInit {
  private weatherService = inject(WeatherService);
  private stateService = inject(StateService);
  private authService = inject(AuthService);
  
  city = signal('Beirut');
  forecast = signal<ForecastData | null>(null);
  loading = signal(false);
  error = signal('');
  
  groupedForecast = computed(() => {
    const forecastData = this.forecast();
    if (!forecastData) return [];
    
    const grouped = new Map<string, ForecastItem[]>();
    
    forecastData.list.forEach(item => {
      const date = new Date(item.dt * 1000).toDateString();
      if (!grouped.has(date)) {
        grouped.set(date, []);
      }
      grouped.get(date)!.push(item);
    });
    
    return Array.from(grouped.entries()).map(([date, forecasts]) => ({
      date: new Date(date),
      forecasts
    }));
  });
  
  ngOnInit(): void {
    this.fetchForecast();
  }
  
  fetchForecast(): void {
    const cityName = this.city();
    
    if (!cityName) {
      this.error.set('Please enter a city name');
      return;
    }
    
    this.loading.set(true);
    this.error.set('');
    
    this.weatherService.getForecast(cityName, 'imperial').subscribe({
      next: (data: any) => {
        this.forecast.set(data);
      },
      error: (err: any) => {
        const errorMsg = err?.error?.message || 'Failed to fetch forecast';
        this.error.set(errorMsg);
      },
      complete: () => {
        this.loading.set(false);
      }
    });
  }
}
