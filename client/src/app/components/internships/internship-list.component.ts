import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { InternshipService } from '../../services/internship.service';
import { AuthService } from '../../services/auth.service';
import { InternshipDto } from '../../models/models';

@Component({
  selector: 'app-internship-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <h2 class="fw-bold mb-4"><i class="bi bi-briefcase-fill text-primary me-2"></i>Available Internships</h2>

    <div class="row g-4">
      @for (internship of internships; track internship.id) {
        <div class="col-md-6 col-lg-4">
          <div class="card h-100">
            <div class="card-body">
              <div class="d-flex justify-content-between align-items-start mb-2">
                <h5 class="card-title fw-bold mb-0">{{ internship.title }}</h5>
                <span class="badge" [class]="'badge-' + internship.status.toLowerCase()">{{ internship.status }}</span>
              </div>
              <p class="text-primary fw-semibold mb-2">
                <i class="bi bi-building me-1"></i>{{ internship.companyName }}
              </p>
              <p class="text-muted small mb-1"><i class="bi bi-geo-alt me-1"></i>{{ internship.location }}</p>
              <p class="text-muted small mb-1"><i class="bi bi-tag me-1"></i>{{ internship.department }}</p>
              <p class="text-muted small mb-1">
                <i class="bi bi-calendar me-1"></i>{{ internship.startDate | date:'mediumDate' }} - {{ internship.endDate | date:'mediumDate' }}
              </p>
              <p class="text-danger small mb-1">
                <i class="bi bi-clock me-1"></i>Deadline: {{ internship.applicationDeadline | date:'mediumDate' }}
              </p>
              @if (internship.stipend) {
                <p class="text-success small mb-1"><i class="bi bi-currency-dollar me-1"></i>{{ internship.stipend }}</p>
              }
              <p class="small text-muted mb-0">
                <i class="bi bi-people me-1"></i>{{ internship.applicationCount }} applicants
              </p>
            </div>
            <div class="card-footer bg-transparent">
              <a [routerLink]="['/internships', internship.id]" class="btn btn-outline-primary btn-sm w-100">
                View Details & Apply
              </a>
            </div>
          </div>
        </div>
      }
    </div>

    @if (internships.length === 0) {
      <div class="text-center py-5">
        <i class="bi bi-inbox text-muted" style="font-size: 4rem;"></i>
        <p class="text-muted mt-3">No internships available.</p>
      </div>
    }
  `
})
export class InternshipListComponent implements OnInit {
  internships: InternshipDto[] = [];

  constructor(private internshipService: InternshipService, public auth: AuthService) {}

  ngOnInit(): void {
    this.internshipService.getOpen().subscribe(data => this.internships = data);
  }
}
