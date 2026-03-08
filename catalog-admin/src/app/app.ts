import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './layout/header/header';
import { MainPage } from './layout/main-page/main-page';

@Component({
  selector: 'app-root',
  imports: [Header, MainPage],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('catalog-admin');
}
