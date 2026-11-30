import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

import { Weather } from '../../models/weather';

@Component({
  selector: 'app-weather-card',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule
  ],
  templateUrl: './weather-card.component.html',
  styleUrl: './weather-card.component.scss'
})
export class WeatherCardComponent {

  @Input({ required: true })
  weather!: Weather;

  get iconUrl(): string {
    const iconCode = this.weather.weather[0]?.icon;

    return iconCode
      ? `https://openweathermap.org/img/wn/${iconCode}@2x.png`
      : '';
  }
}
