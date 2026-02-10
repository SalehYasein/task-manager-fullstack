import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";

@Injectable({
  providedIn: "root",
})
export class ApiService {
  private baseUrl = "http://localhost:3000";

  constructor(private http: HttpClient) { }

  login(data: any) {
    return this.http.post(`${this.baseUrl}/login`, data);
  }

  getTasks() {
    return this.http.get(`${this.baseUrl}/tasks`, this.getHeaders());
  }

  addTask(title: string) {
    return this.http.post(
      `${this.baseUrl}/tasks`,
      { title },
      this.getHeaders()
    );
  }

  deleteTask(id: number) {
    return this.http.delete(`${this.baseUrl}/tasks/${id}`, this.getHeaders());
  }

  updateTask(id: number, title: string) {
    return this.http.put(`${this.baseUrl}/tasks/${id}`, { title },
      this.getHeaders());
  }

  private getHeaders() {
    const token = localStorage.getItem("token");
    return {
      headers: new HttpHeaders({
        Authorization: `Bearer ${token}`,
      }),
    };
  }
}
