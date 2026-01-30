import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { WeatherService } from '../../services/weather.service';
import { LoadingSpinnerComponent } from '../../shared/loading-spinner/loading-spinner';

@Component({
  selector: 'app-weather-dashboard',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, LoadingSpinnerComponent],
  templateUrl: './weather-dashboard.html',
})
export default class WeatherDashboardComponent {
  weatherService = inject(WeatherService);

  searchControl = new FormControl('', [Validators.required, Validators.minLength(2)]);
  today = new Date();

  // Signals for the template
  weather = this.weatherService.weatherResource.value;
  forecast = this.weatherService.forecastResource.value;
  isLoading = this.weatherService.weatherResource.isLoading;
  error = this.weatherService.weatherResource.error;

  search(city: string | null) {
    if (city && this.searchControl.valid) {
      this.weatherService.query.set(city);
      // Feature 7: Auto-save last search
      localStorage.setItem('last_search', city);
    }
  }

  isFavorite(city: string) {
    return this.weatherService.favorites().includes(city);
  }

  // Feature 2: Dynamic Backgrounds
  getWeatherGradient(condition: string = ''): string {
    const c = condition.toLowerCase();
    if (c.includes('clear')) return 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)';
    if (c.includes('cloud')) return 'linear-gradient(135deg, #606c88 0%, #3f4c6b 100%)';
    if (c.includes('rain')) return 'linear-gradient(135deg, #203a43 0%, #2c5364 100%)';
    if (c.includes('snow')) return 'linear-gradient(135deg, #83a4d4 0%, #b6fbff 100%)';
    return 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'; // Default
  }
}
