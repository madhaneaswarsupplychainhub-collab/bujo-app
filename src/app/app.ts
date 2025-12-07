// src/app/app.component.ts
import { Component } from '@angular/core';
import { ThemeService } from './services/theme.service';
import { MaterialModule } from './material.module';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.scss'],
  imports: [MaterialModule, RouterModule]
})
export class App {
  constructor(public theme: ThemeService) {}
}
