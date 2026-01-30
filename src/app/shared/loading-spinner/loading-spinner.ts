import { Component, input } from '@angular/core';

@Component({
  selector: 'app-loading-spinner',
  standalone: true,
  template: `
    <div class="d-flex flex-column align-items-center justify-content-center p-5">
      <div
        class="spinner-border text-primary"
        role="status"
        [style.width.rem]="size()"
        [style.height.rem]="size()"
      >
        <span class="visually-hidden">Loading...</span>
      </div>
      @if (message()) {
        <p class="mt-3 text-muted italic">{{ message() }}</p>
      }
    </div>
  `,
})
export class LoadingSpinnerComponent {
  // Using modern Signal-based inputs (Angular 17+)
  message = input<string>('');
  size = input<number>(3);
}
