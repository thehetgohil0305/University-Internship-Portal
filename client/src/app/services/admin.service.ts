import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DashboardStats, ReportDto, UserDto } from '../models/models';

@Injectable({ providedIn: 'root' })
export class AdminService {
  private apiUrl = 'http://localhost:5000/api/admin';

  constructor(private http: HttpClient) {}

  getStats(): Observable<DashboardStats> {
    return this.http.get<DashboardStats>(`${this.apiUrl}/stats`);
  }

  getReport(): Observable<ReportDto> {
    return this.http.get<ReportDto>(`${this.apiUrl}/report`);
  }

  getUsers(): Observable<UserDto[]> {
    return this.http.get<UserDto[]>(`${this.apiUrl}/users`);
  }

  toggleUser(id: number): Observable<UserDto> {
    return this.http.patch<UserDto>(`${this.apiUrl}/users/${id}/toggle`, {});
  }
}
