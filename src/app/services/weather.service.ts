import { inject, Injectable, signal } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { CurrentWeather, ForecastDay } from '../models/weather.model';

@Injectable({ providedIn: 'root' })
export class WeatherService {
  private apiKey = environment.weatherApiKey;
  private baseUrl = 'https://api.openweathermap.org/data/3.0/';

  // State Signals
  // Feature 7: Initialize with last search from localStorage
  query = signal<string>(localStorage.getItem('last_search') || '');
  // Feature 8: Unit management
  units = signal<'metric' | 'imperial'>(
    (localStorage.getItem('temp_units') as 'metric' | 'imperial') || 'metric',
  );

  // Feature 2 & 8: Current Weather Resource
  // This automatically re-fetches if EITHER query() or units() changes
  weatherResource = httpResource<CurrentWeather>(() => {
    const city = this.query();
    const unit = this.units();
    if (!city) return undefined;

    return {
      url: `${this.baseUrl}/weather`,
      params: { q: city, units: unit, appid: this.apiKey },
      map: (data: any): CurrentWeather => ({
        city: data.name,
        temp: Math.round(data.main.temp),
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        condition: data.weather[0].main,
        icon: data.weather[0].icon,
      }),
    };
  });

  // Feature 3: 5-Day Forecast Resource
  forecastResource = httpResource<ForecastDay[]>(() => {
    const city = this.query();
    const unit = this.units();
    if (!city) return undefined;

    return {
      url: `${this.baseUrl}/forecast`,
      params: { q: city, units: unit, appid: this.apiKey },
      map: (data: any): ForecastDay[] => {
        // The API returns 40 intervals (every 3 hours).
        // We filter to show one entry per day (around noon).
        return data.list
          .filter((item: any) => item.dt_txt.includes('12:00:00'))
          .map((item: any) => ({
            date: item.dt_txt,
            tempMax: Math.round(item.main.temp_max),
            tempMin: Math.round(item.main.temp_min),
            condition: item.weather[0].main,
            icon: item.weather[0].icon,
          }));
      },
    };
  });

  // Feature 6: Favorites logic
  favorites = signal<string[]>(JSON.parse(localStorage.getItem('fav_cities') || '[]'));

  toggleFavorite(city: string) {
    const current = this.favorites();
    const updated = current.includes(city) ? current.filter((c) => c !== city) : [...current, city];

    this.favorites.set(updated);
    localStorage.setItem('fav_cities', JSON.stringify(updated));
  }

  // Helper to update units and persist
  updateUnits(newUnit: 'metric' | 'imperial') {
    this.units.set(newUnit);
    localStorage.setItem('temp_units', newUnit);
  }
}
