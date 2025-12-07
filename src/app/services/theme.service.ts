// src/app/services/theme.service.ts
import { Injectable } from '@angular/core';
import { OverlayContainer } from '@angular/cdk/overlay';

const STORAGE_KEY = 'bujo-theme'; // 'light' | 'dark'

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private current: 'light' | 'dark' = 'light';

  constructor(private overlay: OverlayContainer) {
    const saved = localStorage.getItem(STORAGE_KEY) as 'light' | 'dark' | null;
    this.current = saved ?? 'light';
    this.applyTheme(this.current);
  }

  toggle() {
    this.current = this.current === 'light' ? 'dark' : 'light';
    this.applyTheme(this.current);
    localStorage.setItem(STORAGE_KEY, this.current);
  }

  isDark() {
    return this.current === 'dark';
  }

  private applyTheme(theme: 'light' | 'dark') {
    const body = document.body;
    if (theme === 'dark') {
      body.classList.add('dark-theme');
      body.classList.remove('light-theme');
      // also put class on overlay container for dialogs/menus
      this.overlay.getContainerElement().classList.add('dark-theme');
      this.overlay.getContainerElement().classList.remove('light-theme');
    } else {
      body.classList.add('light-theme');
      body.classList.remove('dark-theme');
      this.overlay.getContainerElement().classList.add('light-theme');
      this.overlay.getContainerElement().classList.remove('dark-theme');
    }
  }
}
