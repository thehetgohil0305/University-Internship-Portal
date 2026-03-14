import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { InternshipService } from '../../services/internship.service';
import { AuthService } from '../../services/auth.service';
import { InternshipDto } from '../../models/models';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <!-- Hero Section -->
    <div class="row mb-5">
      <div class="col-12">
        <div class="p-5 bg-primary text-white rounded-4">
          <h1 class="display-4 fw-bold">University Internship Portal</h1>
          <p class="lead mb-4">
            Connect with top companies, discover exciting internship opportunities,
            and kickstart your career journey.
          </p>
          @if (!auth.isLoggedIn) {
            <a routerLink="/register" class="btn btn-light btn-lg me-3">
              <i class="bi bi-person-plus me-2"></i>Get Started
            </a>
            <a routerLink="/login" class="btn btn-outline-light btn-lg">
              <i class="bi bi-box-arrow-in-right me-2"></i>Sign In
            </a>
          } @else {
            <a routerLink="/internships" class="btn btn-light btn-lg">
              <i class="bi bi-search me-2"></i>Browse Internships
            </a>
          }
        </div>
      </div>
    </div>

    <!-- Stats -->
    <div class="row mb-5 g-4">
      <div class="col-md-3">
        <div class="card stat-card text-center p-4">
          <i class="bi bi-briefcase-fill text-primary fs-1 mb-2"></i>
          <h3 class="fw-bold">{{ internships.length }}</h3>
          <p class="text-muted mb-0">Open Internships</p>
        </div>
      </div>
      <div class="col-md-3">
        <div class="card stat-card text-center p-4">
          <i class="bi bi-building text-success fs-1 mb-2"></i>
          <h3 class="fw-bold">{{ companies.size }}</h3>
          <p class="text-muted mb-0">Companies</p>
        </div>
      </div>
      <div class="col-md-3">
        <div class="card stat-card text-center p-4">
          <i class="bi bi-geo-alt-fill text-warning fs-1 mb-2"></i>
          <h3 class="fw-bold">{{ locations.size }}</h3>
          <p class="text-muted mb-0">Locations</p>
        </div>
      </div>
      <div class="col-md-3">
        <div class="card stat-card text-center p-4">
          <i class="bi bi-tags-fill text-info fs-1 mb-2"></i>
          <h3 class="fw-bold">{{ departments.size }}</h3>
          <p class="text-muted mb-0">Departments</p>
        </div>
      </div>
    </div>

    <!-- Latest Internships -->
    <h3 class="fw-bold mb-3"><i class="bi bi-star-fill text-warning me-2"></i>Latest Internships</h3>
    <div class="row g-4">
      @for (internship of internships.slice(0, 6); track internship.id) {
        <div class="col-md-4">
          <div class="card h-100">
            <div class="card-body">
              <h5 class="card-title fw-bold">{{ internship.title }}</h5>
              <p class="text-muted mb-2">
                <i class="bi bi-building me-1"></i>{{ internship.companyName }}
              </p>
              <p class="mb-1"><i class="bi bi-geo-alt me-1"></i>{{ internship.location }}</p>
              <p class="mb-1"><i class="bi bi-calendar me-1"></i>Deadline: {{ internship.applicationDeadline | date:'mediumDate' }}</p>
              @if (internship.stipend) {
                <p class="mb-2"><i class="bi bi-currency-dollar me-1"></i>{{ internship.stipend }}</p>
              }
              <span class="badge" [class]="'badge-' + internship.status.toLowerCase()">{{ internship.status }}</span>
            </div>
            <div class="card-footer bg-transparent">
              <a [routerLink]="['/internships', internship.id]" class="btn btn-outline-primary btn-sm w-100">
                View Details
              </a>
            </div>
          </div>
        </div>
      }
    </div>

    @if (internships.length === 0) {
      <div class="text-center py-5">
        <i class="bi bi-inbox text-muted" style="font-size: 4rem;"></i>
        <p class="text-muted mt-3">No internships available at the moment.</p>
      </div>
    }
  `
})
export class HomeComponent implements OnInit {
  internships: InternshipDto[] = [];
  companies = new Set<string>();
  locations = new Set<string>();
  departments = new Set<string>();

  constructor(
    private internshipService: InternshipService,
    public auth: AuthService
  ) {}

  ngOnInit(): void {
    this.internshipService.getOpen().subscribe(data => {
      this.internships = data;
      data.forEach(i => {
        this.companies.add(i.companyName);
        this.locations.add(i.location);
        this.departments.add(i.department);
      });
    });
  }
}
