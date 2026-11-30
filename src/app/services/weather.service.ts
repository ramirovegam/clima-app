import { Injectable } from '@angular/core';
import {
  HttpClient,
  HttpParams
} from '@angular/common/http';
import { Observable } from 'rxjs';

import { Weather } from '../models/weather';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class WeatherService {

  private readonly apiUrl =
    'https://api.openweathermap.org/data/2.5/weather';

  constructor(private http: HttpClient) {
  }

  getWeather(
    city: string,
    country: string
  ): Observable<Weather> {

    const cityCountry = country.trim()
      ? `${city.trim()},${country.trim().toUpperCase()}`
      : city.trim();

    const params = new HttpParams()
      .set('q', cityCountry)
      .set('appid', environment.openWeatherApiKey)
      .set('units', 'metric')
      .set('lang', 'es');

    return this.http.get<Weather>(
      this.apiUrl,
      { params }
    );
  }
}
