import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { InternshipService } from '../../services/internship.service';
import { CreateInternshipDto } from '../../models/models';

@Component({
  selector: 'app-create-internship',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h2 class="fw-bold mb-4"><i class="bi bi-plus-circle text-primary me-2"></i>Post New Internship</h2>

    <div class="card">
      <div class="card-body">
        @if (error) {
          <div class="alert alert-danger">{{ error }}</div>
        }
        <form (ngSubmit)="submit()">
          <div class="row">
            <div class="col-md-8 mb-3">
              <label class="form-label fw-semibold">Title</label>
              <input type="text" class="form-control" [(ngModel)]="form.title" name="title" required
                     placeholder="e.g., Software Engineering Intern">
            </div>
            <div class="col-md-4 mb-3">
              <label class="form-label fw-semibold">Department</label>
              <input type="text" class="form-control" [(ngModel)]="form.department" name="department" required
                     placeholder="e.g., Engineering">
            </div>
            <div class="col-12 mb-3">
              <label class="form-label fw-semibold">Description</label>
              <textarea class="form-control" rows="5" [(ngModel)]="form.description" name="description" required
                        placeholder="Describe the internship role, responsibilities, etc."></textarea>
            </div>
            <div class="col-md-6 mb-3">
              <label class="form-label fw-semibold">Location</label>
              <input type="text" class="form-control" [(ngModel)]="form.location" name="location" required
                     placeholder="e.g., Bangalore, India">
            </div>
            <div class="col-md-6 mb-3">
              <label class="form-label fw-semibold">Stipend</label>
              <input type="text" class="form-control" [(ngModel)]="form.stipend" name="stipend"
                     placeholder="e.g., ₹15,000/month">
            </div>
            <div class="col-md-4 mb-3">
              <label class="form-label fw-semibold">Start Date</label>
              <input type="date" class="form-control" [(ngModel)]="form.startDate" name="startDate" required>
            </div>
            <div class="col-md-4 mb-3">
              <label class="form-label fw-semibold">End Date</label>
              <input type="date" class="form-control" [(ngModel)]="form.endDate" name="endDate" required>
            </div>
            <div class="col-md-4 mb-3">
              <label class="form-label fw-semibold">Application Deadline</label>
              <input type="date" class="form-control" [(ngModel)]="form.applicationDeadline" name="applicationDeadline" required>
            </div>
            <div class="col-md-4 mb-3">
              <label class="form-label fw-semibold">Max Applicants</label>
              <input type="number" class="form-control" [(ngModel)]="form.maxApplicants" name="maxApplicants" min="1" required>
            </div>
            <div class="col-md-8 mb-3">
              <label class="form-label fw-semibold">Required Skills</label>
              <input type="text" class="form-control" [(ngModel)]="form.requiredSkills" name="requiredSkills"
                     placeholder="e.g., C#, Angular, SQL Server">
            </div>
            <div class="col-12 mb-3">
              <label class="form-label fw-semibold">Eligibility Criteria</label>
              <textarea class="form-control" rows="3" [(ngModel)]="form.eligibilityCriteria" name="eligibilityCriteria"
                        placeholder="e.g., Final year students with GPA > 7.0"></textarea>
            </div>
          </div>
          <button type="submit" class="btn btn-primary" [disabled]="saving">
            @if (saving) { <span class="spinner-border spinner-border-sm me-2"></span> }
            Post Internship
          </button>
          <button type="button" class="btn btn-outline-secondary ms-2" (click)="cancel()">Cancel</button>
        </form>
      </div>
    </div>
  `
})
export class CreateInternshipComponent {
  form: CreateInternshipDto = {
    title: '', description: '', location: '', department: '',
    startDate: '', endDate: '', applicationDeadline: '',
    maxApplicants: 50, stipend: '', requiredSkills: '', eligibilityCriteria: ''
  };
  saving = false;
  error = '';

  constructor(private internshipService: InternshipService, private router: Router) {}

  submit(): void {
    this.saving = true;
    this.error = '';
    this.internshipService.create(this.form).subscribe({
      next: (newInternship) => {
        this.saving = false;
        this.router.navigate(['/company/internships'], { state: { newInternship } });
      },
      error: (err) => {
        this.saving = false;
        this.error = err.error?.message || 'Failed to create internship.';
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/company/internships']);
  }
}
