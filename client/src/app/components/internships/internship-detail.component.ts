import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { InternshipService } from '../../services/internship.service';
import { ApplicationService } from '../../services/application.service';
import { AuthService } from '../../services/auth.service';
import { InternshipDto } from '../../models/models';

@Component({
  selector: 'app-internship-detail',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    @if (internship) {
      <div class="row">
        <div class="col-lg-8">
          <div class="card">
            <div class="card-header bg-primary text-white d-flex justify-content-between align-items-center">
              <h4 class="mb-0">{{ internship.title }}</h4>
              <span class="badge bg-light text-primary">{{ internship.status }}</span>
            </div>
            <div class="card-body">
              <div class="row mb-3">
                <div class="col-md-6">
                  <p><i class="bi bi-building text-primary me-2"></i><strong>Company:</strong> {{ internship.companyName }}</p>
                  <p><i class="bi bi-geo-alt text-danger me-2"></i><strong>Location:</strong> {{ internship.location }}</p>
                  <p><i class="bi bi-tag text-info me-2"></i><strong>Department:</strong> {{ internship.department }}</p>
                </div>
                <div class="col-md-6">
                  <p><i class="bi bi-calendar text-success me-2"></i><strong>Duration:</strong> {{ internship.startDate | date:'mediumDate' }} - {{ internship.endDate | date:'mediumDate' }}</p>
                  <p><i class="bi bi-clock text-warning me-2"></i><strong>Deadline:</strong> {{ internship.applicationDeadline | date:'mediumDate' }}</p>
                  @if (internship.stipend) {
                    <p><i class="bi bi-currency-dollar text-success me-2"></i><strong>Stipend:</strong> {{ internship.stipend }}</p>
                  }
                </div>
              </div>

              <h5 class="fw-bold">Description</h5>
              <p>{{ internship.description }}</p>

              @if (internship.requiredSkills) {
                <h5 class="fw-bold">Required Skills</h5>
                <p>{{ internship.requiredSkills }}</p>
              }

              @if (internship.eligibilityCriteria) {
                <h5 class="fw-bold">Eligibility Criteria</h5>
                <p>{{ internship.eligibilityCriteria }}</p>
              }

              <p class="text-muted"><i class="bi bi-people me-1"></i>{{ internship.applicationCount }} applications | Max {{ internship.maxApplicants }} applicants</p>
            </div>
          </div>
        </div>

        <div class="col-lg-4">
          @if (auth.hasRole('Student') && internship.status === 'Open') {
            <div class="card">
              <div class="card-header bg-success text-white">
                <h5 class="mb-0"><i class="bi bi-send me-2"></i>Apply Now</h5>
              </div>
              <div class="card-body">
                @if (applied) {
                  <div class="alert alert-info">You have already applied to this internship.</div>
                } @else {
                  @if (applyError) {
                    <div class="alert alert-danger">{{ applyError }}</div>
                  }
                  @if (applySuccess) {
                    <div class="alert alert-success">Application submitted successfully!</div>
                  }
                  <div class="mb-3">
                    <label class="form-label fw-semibold">Cover Letter (optional)</label>
                    <textarea class="form-control" rows="5" [(ngModel)]="coverLetter"
                              placeholder="Tell the company why you're a great fit..."></textarea>
                  </div>
                  <button class="btn btn-success w-100" (click)="apply()" [disabled]="applying">
                    @if (applying) {
                      <span class="spinner-border spinner-border-sm me-2"></span>
                    }
                    Submit Application
                  </button>
                }
              </div>
            </div>
          }

          @if (!auth.isLoggedIn) {
            <div class="card">
              <div class="card-body text-center">
                <p class="mb-2">Login as a student to apply for this internship.</p>
                <a routerLink="/login" class="btn btn-primary">Sign In</a>
              </div>
            </div>
          }
        </div>
      </div>
    }
  `
})
export class InternshipDetailComponent implements OnInit {
  internship: InternshipDto | null = null;
  coverLetter = '';
  applied = false;
  applying = false;
  applyError = '';
  applySuccess = false;

  constructor(
    private route: ActivatedRoute,
    private internshipService: InternshipService,
    private applicationService: ApplicationService,
    public auth: AuthService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.internshipService.getById(id).subscribe(data => this.internship = data);
  }

  apply(): void {
    if (!this.internship) return;
    this.applying = true;
    this.applyError = '';
    this.applicationService.apply({
      internshipId: this.internship.id,
      coverLetter: this.coverLetter || undefined
    }).subscribe({
      next: () => {
        this.applying = false;
        this.applySuccess = true;
        this.applied = true;
      },
      error: (err) => {
        this.applying = false;
        this.applyError = err.error?.message || 'Application failed.';
        if (this.applyError.includes('already applied')) {
          this.applied = true;
        }
      }
    });
  }
}
