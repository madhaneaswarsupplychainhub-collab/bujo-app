// src/app/home/home.component.ts
import { Component, ViewChild } from '@angular/core';
import { ApiService } from '../services/api.service';
import { Task } from '../models/task.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MaterialModule } from '../material.module';
import { ScanPreviewComponent } from '../scan-preview/scan-preview.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, MaterialModule, ScanPreviewComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
  tasks: Task[] = [];
  newTask = '';

  // reference to the scan preview to feed image
  @ViewChild(ScanPreviewComponent) preview!: ScanPreviewComponent;

  constructor(private api: ApiService) {
    this.loadTasks();
  }

  loadTasks() {
    this.api.getTasks().subscribe(res => this.tasks = (res as any[]).map(r => ({
      id: r.id,
      title: r.title ?? r.name ?? 'Untitled',
      status: r.completed ? 'completed' : 'pending'
    })));
  }

  addTask() {
    if (!this.newTask) return;
    this.api.addTask({ title: this.newTask, status: 'pending' }).subscribe(() => {
      this.newTask = '';
      this.loadTasks();
    });
  }

  updateStatus(task: Task, newStatus: string) {
    this.api.updateTask(task.id, { ...task, status: newStatus }).subscribe(() => this.loadTasks());
  }

  deleteTask(id: number) {
    this.api.deleteTask(id).subscribe(() => this.loadTasks());
  }

  onFileSelected(event: any) {
    const file: File = event.target.files?.[0];
    if (!file) return;
    // show preview locally
    this.preview.loadFile(file);

    // send file to API (dummy) — the backend will handle OCR/scan processing
    this.api.uploadScan(file).subscribe({
      next: (res) => {
        console.log('Scan API response', res);
        // reload tasks after backend processed scan
        this.loadTasks();
      },
      error: (err) => console.error('Scan upload failed', err)
    });
  }
}
