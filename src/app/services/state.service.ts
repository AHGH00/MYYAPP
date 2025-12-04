import { Injectable, inject, signal, computed } from '@angular/core';
import { User } from './auth.service';

export interface WeatherState {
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

export interface AppState {
  user: User | null;
  weather: WeatherState | null;
  city: string;
  units: 'metric' | 'imperial';
  loading: boolean;
  error: string | null;
  theme: 'light' | 'dark';
}

@Injectable({
  providedIn: 'root'
})
export class StateService {

  private userSignal = signal<User | null>(null);
  private weatherSignal = signal<WeatherState | null>(null);
  private citySignal = signal<string>('Beirut');
  private unitsSignal = signal<'metric' | 'imperial'>('imperial');
  private loadingSignal = signal<boolean>(false);
  private errorSignal = signal<string | null>(null);
  private themeSignal = signal<'light' | 'dark'>('light');

  appState = computed(() => ({
    user: this.userSignal(),
    weather: this.weatherSignal(),
    city: this.citySignal(),
    units: this.unitsSignal(),
    loading: this.loadingSignal(),
    error: this.errorSignal(),
    theme: this.themeSignal()
  }));

  weatherDisplay = computed(() => {
    const weather = this.weatherSignal();
    const units = this.unitsSignal();
    return weather ? {
      ...weather,
      tempUnit: units === 'metric' ? '°C' : '°F'
    } : null;
  });

  constructor() {
    this.initializeState();
  }

  private initializeState(): void {
    try {
      if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
        const stored = localStorage.getItem('theme') as 'light' | 'dark' | null;
        this.themeSignal.set(stored ?? 'light');
        return;
      }
    } catch (e) {

    }
    this.themeSignal.set('light');
  }

  setUser(user: User | null): void {
    this.userSignal.set(user);
  }

  setWeather(weather: WeatherState): void {
    this.weatherSignal.set(weather);
  }

  setCity(city: string): void {
    this.citySignal.set(city);
  }

  setUnits(units: 'metric' | 'imperial'): void {
    this.unitsSignal.set(units);
  }

  setLoading(loading: boolean): void {
    this.loadingSignal.set(loading);
  }

  setError(error: string | null): void {
    this.errorSignal.set(error);
  }

  clearError(): void {
    this.errorSignal.set(null);
  }

  setTheme(theme: 'light' | 'dark'): void {
    this.themeSignal.set(theme);
    try {
      if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
        localStorage.setItem('theme', theme);
      }
    } catch {

    }
  }

  toggleTheme(): void {
    const newTheme = this.themeSignal() === 'light' ? 'dark' : 'light';
    this.setTheme(newTheme);
  }

  getState(): AppState {
    return this.appState();
  }

  getUser(): User | null {
    return this.userSignal();
  }

  getWeather(): WeatherState | null {
    return this.weatherSignal();
  }

  getCity(): string {
    return this.citySignal();
  }

  getUnits(): 'metric' | 'imperial' {
    return this.unitsSignal();
  }

  getTheme(): 'light' | 'dark' {
    return this.themeSignal();
  }

  getLoading(): boolean {
    return this.loadingSignal();
  }

  getError(): string | null {
    return this.errorSignal();
  }
}