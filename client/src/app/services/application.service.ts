import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApplicationDto, CreateApplicationDto, UpdateApplicationStatusDto } from '../models/models';

@Injectable({ providedIn: 'root' })
export class ApplicationService {
  private apiUrl = 'http://localhost:5000/api/applications';

  constructor(private http: HttpClient) {}

  apply(dto: CreateApplicationDto): Observable<ApplicationDto> {
    return this.http.post<ApplicationDto>(this.apiUrl, dto);
  }

  getMyApplications(): Observable<ApplicationDto[]> {
    return this.http.get<ApplicationDto[]>(`${this.apiUrl}/my`);
  }

  getByInternship(internshipId: number): Observable<ApplicationDto[]> {
    return this.http.get<ApplicationDto[]>(`${this.apiUrl}/internship/${internshipId}`);
  }

  getAll(): Observable<ApplicationDto[]> {
    return this.http.get<ApplicationDto[]>(this.apiUrl);
  }

  updateStatus(id: number, dto: UpdateApplicationStatusDto): Observable<ApplicationDto> {
    return this.http.patch<ApplicationDto>(`${this.apiUrl}/${id}/status`, dto);
  }

  withdraw(id: number): Observable<void> {
    return this.http.patch<void>(`${this.apiUrl}/${id}/withdraw`, {});
  }
}
