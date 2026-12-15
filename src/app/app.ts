import { Component } from '@angular/core';
import { lawyer } from './data/lawyer';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly lawyer = lawyer;
}
