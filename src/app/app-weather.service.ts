import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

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
}

@Injectable({
  providedIn: 'root'
})
export class AppWeatherService {
  private apiUrl = 'https://api.openweathermap.org/data/2.5/weather?q=Beirut,{country%20code}&appid=76c425f83d3dd4a696721e5d4d4cc3fe&units=imperial';
  private http = inject(HttpClient);

  getWeatherData(): Observable<WeatherData> {
    return this.http.get<WeatherData>(this.apiUrl);
  }
}
