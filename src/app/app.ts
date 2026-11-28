import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Resume } from './resume/resume';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Resume],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('shivrajR');
}
