import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { InternshipDto, CreateInternshipDto } from '../models/models';

@Injectable({ providedIn: 'root' })
export class InternshipService {
  private apiUrl = 'http://localhost:5000/api/internships';

  constructor(private http: HttpClient) {}

  getAll(): Observable<InternshipDto[]> {
    return this.http.get<InternshipDto[]>(this.apiUrl);
  }

  getOpen(): Observable<InternshipDto[]> {
    return this.http.get<InternshipDto[]>(`${this.apiUrl}/open`);
  }

  getById(id: number): Observable<InternshipDto> {
    return this.http.get<InternshipDto>(`${this.apiUrl}/${id}`);
  }

  getMyInternships(): Observable<InternshipDto[]> {
    return this.http.get<InternshipDto[]>(`${this.apiUrl}/company`);
  }

  create(dto: CreateInternshipDto): Observable<InternshipDto> {
    return this.http.post<InternshipDto>(this.apiUrl, dto);
  }

  update(id: number, dto: CreateInternshipDto): Observable<InternshipDto> {
    return this.http.put<InternshipDto>(`${this.apiUrl}/${id}`, dto);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  close(id: number): Observable<void> {
    return this.http.patch<void>(`${this.apiUrl}/${id}/close`, {});
  }
}
