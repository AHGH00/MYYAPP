import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, tap, catchError, of } from 'rxjs';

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

interface ForecastData {
  list: Array<{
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
  }>;
  city: {
    name: string;
    country: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class WeatherService {
  private apiKey = '76c425f83d3dd4a696721e5d4d4cc3fe';
  private http = inject(HttpClient);
  
  // Cache signals
  private weatherCache = signal<Map<string, WeatherData>>(new Map());
  private forecastCache = signal<Map<string, ForecastData>>(new Map());

  getweather(city: string, units: string): Observable<WeatherData> {
    const cacheKey = `${city}-${units}`;
    const cached = this.weatherCache().get(cacheKey);
    
    if (cached) {
      return of(cached);
    }
    
    return this.http.get<WeatherData>(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${this.apiKey}&units=${units}`
    ).pipe(
      tap(data => {
        const newCache = new Map(this.weatherCache());
        newCache.set(cacheKey, data);
        this.weatherCache.set(newCache);
      }),
      catchError(error => {
        console.error('Error fetching weather data:', error);
        throw error;
      })
    );
  }
  
  /**
   * Get weather forecast for a city
   */
  getForecast(city: string, units: string): Observable<ForecastData> {
    const cacheKey = `${city}-${units}`;
    const cached = this.forecastCache().get(cacheKey);
    
    if (cached) {
      return of(cached);
    }
    
    return this.http.get<ForecastData>(
      `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${this.apiKey}&units=${units}`
    ).pipe(
      tap(data => {
        const newCache = new Map(this.forecastCache());
        newCache.set(cacheKey, data);
        this.forecastCache.set(newCache);
      }),
      catchError(error => {
        console.error('Error fetching forecast data:', error);
        throw error;
      })
    );
  }
  
  /**
   * Get weather by coordinates
   */
  getWeatherByCoordinates(lat: number, lon: number, units: string): Observable<WeatherData> {
    return this.http.get<WeatherData>(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=${units}`
    ).pipe(
      catchError(error => {
        console.error('Error fetching weather by coordinates:', error);
        throw error;
      })
    );
  }
  
  /**
   * Clear cache for a specific city or all cities
   */
  clearCache(city?: string, units?: string): void {
    if (city && units) {
      const cacheKey = `${city}-${units}`;
      const newWeatherCache = new Map(this.weatherCache());
      const newForecastCache = new Map(this.forecastCache());
      newWeatherCache.delete(cacheKey);
      newForecastCache.delete(cacheKey);
      this.weatherCache.set(newWeatherCache);
      this.forecastCache.set(newForecastCache);
    } else {
      this.weatherCache.set(new Map());
      this.forecastCache.set(new Map());
    }
  }
}