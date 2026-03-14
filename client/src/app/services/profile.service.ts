import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  StudentProfileDto, UpdateStudentProfileDto,
  CompanyProfileDto, UpdateCompanyProfileDto,
  FacultyProfileDto
} from '../models/models';

@Injectable({ providedIn: 'root' })
export class ProfileService {
  private apiUrl = 'http://localhost:5000/api/profile';

  constructor(private http: HttpClient) {}

  getStudentProfile(): Observable<StudentProfileDto> {
    return this.http.get<StudentProfileDto>(`${this.apiUrl}/student`);
  }

  updateStudentProfile(dto: UpdateStudentProfileDto): Observable<StudentProfileDto> {
    return this.http.put<StudentProfileDto>(`${this.apiUrl}/student`, dto);
  }

  getCompanyProfile(): Observable<CompanyProfileDto> {
    return this.http.get<CompanyProfileDto>(`${this.apiUrl}/company`);
  }

  updateCompanyProfile(dto: UpdateCompanyProfileDto): Observable<CompanyProfileDto> {
    return this.http.put<CompanyProfileDto>(`${this.apiUrl}/company`, dto);
  }

  getFacultyProfile(): Observable<FacultyProfileDto> {
    return this.http.get<FacultyProfileDto>(`${this.apiUrl}/faculty`);
  }
}
