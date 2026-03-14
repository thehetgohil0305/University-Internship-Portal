import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProfileService } from '../../services/profile.service';
import { StudentProfileDto, UpdateStudentProfileDto } from '../../models/models';

@Component({
  selector: 'app-student-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h2 class="fw-bold mb-4"><i class="bi bi-person-fill text-primary me-2"></i>Student Profile</h2>

    @if (profile) {
      <div class="card">
        <div class="card-body">
          @if (success) {
            <div class="alert alert-success">Profile updated successfully!</div>
          }
          <form (ngSubmit)="save()">
            <div class="row">
              <div class="col-md-6 mb-3">
                <label class="form-label fw-semibold">University</label>
                <input type="text" class="form-control" [(ngModel)]="form.university" name="university" required>
              </div>
              <div class="col-md-6 mb-3">
                <label class="form-label fw-semibold">Department</label>
                <input type="text" class="form-control" [(ngModel)]="form.department" name="department" required>
              </div>
              <div class="col-md-4 mb-3">
                <label class="form-label fw-semibold">Student ID</label>
                <input type="text" class="form-control" [(ngModel)]="form.studentId" name="studentId" required>
              </div>
              <div class="col-md-4 mb-3">
                <label class="form-label fw-semibold">GPA</label>
                <input type="number" class="form-control" [(ngModel)]="form.gpa" name="gpa" step="0.01" min="0" max="10">
              </div>
              <div class="col-md-4 mb-3">
                <label class="form-label fw-semibold">Graduation Year</label>
                <input type="number" class="form-control" [(ngModel)]="form.graduationYear" name="graduationYear">
              </div>
              <div class="col-md-6 mb-3">
                <label class="form-label fw-semibold">Phone</label>
                <input type="text" class="form-control" [(ngModel)]="form.phone" name="phone">
              </div>
              <div class="col-md-6 mb-3">
                <label class="form-label fw-semibold">Resume URL</label>
                <input type="text" class="form-control" [(ngModel)]="form.resumeUrl" name="resumeUrl"
                       placeholder="Link to your resume">
              </div>
              <div class="col-12 mb-3">
                <label class="form-label fw-semibold">Skills</label>
                <textarea class="form-control" rows="3" [(ngModel)]="form.skills" name="skills"
                          placeholder="e.g., C#, Angular, SQL Server, Python"></textarea>
              </div>
            </div>
            <button type="submit" class="btn btn-primary" [disabled]="saving">
              @if (saving) {
                <span class="spinner-border spinner-border-sm me-2"></span>
              }
              Save Profile
            </button>
          </form>
        </div>
      </div>
    }
  `
})
export class StudentProfileComponent implements OnInit {
  profile: StudentProfileDto | null = null;
  form: UpdateStudentProfileDto = {
    university: '', department: '', studentId: '',
    gpa: 0, graduationYear: 2026, resumeUrl: '', skills: '', phone: ''
  };
  saving = false;
  success = false;

  constructor(private profileService: ProfileService) {}

  ngOnInit(): void {
    this.profileService.getStudentProfile().subscribe(p => {
      this.profile = p;
      this.form = {
        university: p.university, department: p.department, studentId: p.studentId,
        gpa: p.gpa, graduationYear: p.graduationYear,
        resumeUrl: p.resumeUrl || '', skills: p.skills || '', phone: p.phone || ''
      };
    });
  }

  save(): void {
    this.saving = true;
    this.success = false;
    this.profileService.updateStudentProfile(this.form).subscribe({
      next: (p) => {
        this.profile = p;
        this.saving = false;
        this.success = true;
      },
      error: () => this.saving = false
    });
  }
}
