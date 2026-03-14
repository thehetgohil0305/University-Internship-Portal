import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminService } from '../../services/admin.service';
import { DashboardStats } from '../../models/models';

@Component({
  selector: 'app-faculty-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2 class="fw-bold mb-4"><i class="bi bi-speedometer2 text-primary me-2"></i>Faculty Dashboard</h2>

    @if (stats) {
      <div class="row g-4 mb-4">
        <div class="col-md-3">
          <div class="card stat-card bg-primary text-white p-3 text-center">
            <i class="bi bi-mortarboard fs-1 mb-2"></i>
            <h3 class="fw-bold">{{ stats.totalStudents }}</h3>
            <p class="mb-0">Students</p>
          </div>
        </div>
        <div class="col-md-3">
          <div class="card stat-card bg-success text-white p-3 text-center">
            <i class="bi bi-briefcase fs-1 mb-2"></i>
            <h3 class="fw-bold">{{ stats.totalInternships }}</h3>
            <p class="mb-0">Internships</p>
          </div>
        </div>
        <div class="col-md-3">
          <div class="card stat-card bg-info text-white p-3 text-center">
            <i class="bi bi-file-earmark-text fs-1 mb-2"></i>
            <h3 class="fw-bold">{{ stats.totalApplications }}</h3>
            <p class="mb-0">Applications</p>
          </div>
        </div>
        <div class="col-md-3">
          <div class="card stat-card bg-warning text-dark p-3 text-center">
            <i class="bi bi-check-circle fs-1 mb-2"></i>
            <h3 class="fw-bold">{{ stats.acceptedApplications }}</h3>
            <p class="mb-0">Selections</p>
          </div>
        </div>
      </div>

      <div class="row g-4">
        <div class="col-md-6">
          <div class="card p-4">
            <h5 class="fw-bold mb-3">Application Status Breakdown</h5>
            <div class="d-flex justify-content-between mb-2">
              <span>Pending</span>
              <span class="badge badge-pending">{{ stats.pendingApplications }}</span>
            </div>
            <div class="d-flex justify-content-between mb-2">
              <span>Accepted</span>
              <span class="badge badge-accepted">{{ stats.acceptedApplications }}</span>
            </div>
            <div class="d-flex justify-content-between mb-2">
              <span>Rejected</span>
              <span class="badge badge-rejected">{{ stats.rejectedApplications }}</span>
            </div>
          </div>
        </div>
        <div class="col-md-6">
          <div class="card p-4">
            <h5 class="fw-bold mb-3">Quick Stats</h5>
            <div class="d-flex justify-content-between mb-2">
              <span>Open Internships</span>
              <span class="badge bg-success">{{ stats.openInternships }}</span>
            </div>
            <div class="d-flex justify-content-between mb-2">
              <span>Total Companies</span>
              <span class="badge bg-primary">{{ stats.totalCompanies }}</span>
            </div>
          </div>
        </div>
      </div>
    }
  `
})
export class FacultyDashboardComponent implements OnInit {
  stats: DashboardStats | null = null;

  constructor(private adminService: AdminService) {}

  ngOnInit(): void {
    this.adminService.getStats().subscribe(data => this.stats = data);
  }
}
