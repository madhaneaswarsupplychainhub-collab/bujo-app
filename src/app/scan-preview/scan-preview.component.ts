// src/app/scan-preview/scan-preview.component.ts
import { Component, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaterialModule } from '../material.module';

@Component({
  selector: 'scan-preview',
  standalone: true,
  imports: [CommonModule, MaterialModule],
  templateUrl: './scan-preview.component.html',
  styleUrls: ['./scan-preview.component.scss']
})
export class ScanPreviewComponent {
  @ViewChild('imgEl') imgEl!: ElementRef<HTMLImageElement>;

  previewSrc: string | null = null;
  zoom = 1;
  rotation = 0;
  loading = false;

  loadFile(file: File) {
    this.loading = true;
    const reader = new FileReader();
    reader.onload = (e) => {
      this.previewSrc = e.target?.result as string;
      this.zoom = 1;
      this.rotation = 0;
      this.loading = false;
    };
    reader.onerror = () => {
      this.loading = false;
      alert('Failed to load image for preview.');
    };
    reader.readAsDataURL(file);
  }

  zoomIn() { this.zoom = Math.min(this.zoom + 0.2, 3); this.applyTransform(); }
  zoomOut() { this.zoom = Math.max(this.zoom - 0.2, 0.4); this.applyTransform(); }
  rotateLeft() { this.rotation = (this.rotation - 90) % 360; this.applyTransform(); }
  rotateRight() { this.rotation = (this.rotation + 90) % 360; this.applyTransform(); }

  applyTransform() {
    if (!this.imgEl) return;
    const el = this.imgEl.nativeElement;
    el.style.transform = `scale(${this.zoom}) rotate(${this.rotation}deg)`;
  }

  resetView() {
    this.zoom = 1;
    this.rotation = 0;
    this.applyTransform();
  }
}
