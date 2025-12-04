import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WeatherService } from '../weather.service';
import { StateService } from '../services/state.service';
import { AuthService } from '../services/auth.service';

interface WeatherData {
  main?: {
    temp: number;
    feels_like: number;
    pressure: number;
    humidity: number;
  };
  weather?: {
    main: string;
    description: string;
  }[];
  wind?: {
    speed: number;
  };
  clouds?: {
    all: number;
  };
  name?: string;
  sys?: {
    country: string;
    sunrise: number;
    sunset: number;
  };
}

@Component({
  selector: 'app-weather',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './weather.component.html',
  styleUrls: ['./weather.component.css']
})
export class WeatherComponent implements OnInit {
  private weatherService = inject(WeatherService);
  private stateService = inject(StateService);
  private authService = inject(AuthService);
  
  // Signals
  private citySignal = signal('Beirut');
  private unitsSignal = signal<'metric' | 'imperial'>('imperial');
  private weatherSignal = signal<WeatherData | null>(null);
  private loadingSignal = signal(false);
  private errorSignal = signal('');
  private citiesHistorySignal = signal<string[]>(['Beirut', 'London', 'New York', 'Tokyo']);
  
  // Computed signals for template binding
  city = this.citySignal;
  units = this.unitsSignal;
  weather = this.weatherSignal;
  loading = this.loadingSignal;
  error = this.errorSignal;
  citiesHistory = this.citiesHistorySignal;
  
  tempUnit = computed(() => this.unitsSignal() === 'metric' ? '°C' : '°F');
  speedUnit = computed(() => this.unitsSignal() === 'metric' ? 'm/s' : 'mph');
  currentUser = this.authService.currentUser;

  ngOnInit(): void {
    this.fetchWeather();
  }

  fetchWeather(): void {
    const cityValue = this.citySignal();
    const unitsValue = this.unitsSignal();
    
    if (!cityValue) {
      this.errorSignal.set('Please enter a city name');
      return;
    }
    
    this.loadingSignal.set(true);
    this.errorSignal.set('');
    
    this.weatherService.getweather(cityValue, unitsValue).subscribe({
      next: (res: WeatherData) => {
        this.weatherSignal.set(res);
        this.stateService.setWeather(res);
        this.stateService.setCity(cityValue);
        this.stateService.setUnits(unitsValue);
        
        // Add to history if not already there
        const history = this.citiesHistorySignal();
        if (!history.includes(cityValue)) {
          this.citiesHistorySignal.set([cityValue, ...history.slice(0, 9)]);
        }
      },
      error: (error: any) => {
        const errorMsg = error?.message || error?.error?.message || 'Failed to fetch weather data';
        this.errorSignal.set(errorMsg);
        this.stateService.setError(errorMsg);
      },
      complete: () => {
        this.loadingSignal.set(false);
      }
    });
  }
  
  onSearchSubmit(): void {
    this.fetchWeather();
  }
  
  setCity(cityName: string): void {
    this.citySignal.set(cityName);
    this.fetchWeather();
  }
  
  toggleUnits(): void {
    const newUnits = this.unitsSignal() === 'metric' ? 'imperial' : 'metric';
    this.unitsSignal.set(newUnits);
    this.fetchWeather();
  }
  
  getCurrentTime(timestamp: number): string {
    if (!timestamp) return '';
    const date = new Date(timestamp * 1000);
    return date.toLocaleTimeString();
  }
}
