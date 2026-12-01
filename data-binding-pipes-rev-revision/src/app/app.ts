import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DatePipe, UpperCasePipe } from '@angular/common';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, DatePipe, UpperCasePipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('data-binding-pipes-rev-revision');
  birthday: Date = new Date(2026, 11, 13);
  isFullDate = false;
  toggleFormat(): void {
    this.isFullDate = !this.isFullDate;
  }
}
