import { Component } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { Weather } from '../../models/weather';
import { WeatherService } from '../../services/weather.service';
import {
  WeatherCardComponent
} from '../../components/weather-card/weather-card.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    FormsModule,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatProgressSpinnerModule,
    WeatherCardComponent
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

  city = '';
  country = 'MX';

  weather: Weather | null = null;
  loading = false;
  errorMessage = '';

  constructor(
    private weatherService: WeatherService
  ) {
  }

  searchWeather(): void {
    const cleanCity = this.city.trim();
    const cleanCountry = this.country.trim().toUpperCase();

    if (!cleanCity) {
      this.errorMessage =
        'Escribe el nombre de una ciudad.';
      this.weather = null;
      return;
    }

    if (
      cleanCountry &&
      !/^[A-Z]{2}$/.test(cleanCountry)
    ) {
      this.errorMessage =
        'El país debe tener dos letras, por ejemplo MX.';
      this.weather = null;
      return;
    }

    this.city = cleanCity;
    this.country = cleanCountry;
    this.loading = true;
    this.errorMessage = '';
    this.weather = null;

    this.weatherService
      .getWeather(cleanCity, cleanCountry)
      .subscribe({
        next: (weatherData: Weather) => {
          this.weather = weatherData;
          this.loading = false;
        },
        error: (error: HttpErrorResponse) => {
          this.loading = false;
          this.weather = null;
          this.handleError(error);
        }
      });
  }

  private handleError(
    error: HttpErrorResponse
  ): void {
    switch (error.status) {
      case 0:
        this.errorMessage =
          'No fue posible conectarse con OpenWeather. ' +
          'Revisa tu conexión a Internet.';
        break;

      case 401:
        this.errorMessage =
          'La API key no es válida o todavía no está activa.';
        break;

      case 404:
        this.errorMessage =
          'No encontramos esa ciudad. Revisa el nombre y el país.';
        break;

      case 429:
        this.errorMessage =
          'Se alcanzó el límite de consultas. Intenta más tarde.';
        break;

      default:
        this.errorMessage =
          'Ocurrió un error al consultar el clima.';
    }
  }
}
