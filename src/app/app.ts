import { Component, signal, ViewEncapsulation } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Calculator } from './components/calculator/calculator';

@Component({
  imports: [RouterOutlet, Calculator],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
  encapsulation: ViewEncapsulation.None,
})
export class App {
  protected readonly title = signal('ng-calc');
  
}
