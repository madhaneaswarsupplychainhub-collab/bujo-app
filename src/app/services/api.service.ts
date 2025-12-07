import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ApiService {

  constructor(private http: HttpClient) {}

  baseUrl = 'https://jsonplaceholder.typicode.com'; // Fake API

  getTasks() {
    return this.http.get<any[]>(`${this.baseUrl}/todos?_limit=5`);
  }

  addTask(body: any) {
    return this.http.post(`${this.baseUrl}/todos`, body);
  }

  updateTask(id: number, body: any) {
    return this.http.put(`${this.baseUrl}/todos/${id}`, body);
  }

  deleteTask(id: number) {
    return this.http.delete(`${this.baseUrl}/todos/${id}`);
  }

  uploadScan(file: File) {
    const fd = new FormData();
    fd.append("scan", file);

    // Dummy endpoint
    return this.http.post("https://httpbin.org/post", fd);
  }
}
