import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AdminService } from '../../services/admin.service';
import { DashboardStats } from '../../models/models';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <h2 class="fw-bold mb-4"><i class="bi bi-speedometer2 text-primary me-2"></i>Admin Dashboard</h2>

    @if (stats) {
      <div class="row g-4 mb-4">
        <div class="col-md-3">
          <div class="card stat-card bg-primary text-white p-3 text-center">
            <i class="bi bi-mortarboard fs-1 mb-2"></i>
            <h3 class="fw-bold">{{ stats.totalStudents }}</h3>
            <p class="mb-0">Total Students</p>
          </div>
        </div>
        <div class="col-md-3">
          <div class="card stat-card bg-success text-white p-3 text-center">
            <i class="bi bi-building fs-1 mb-2"></i>
            <h3 class="fw-bold">{{ stats.totalCompanies }}</h3>
            <p class="mb-0">Total Companies</p>
          </div>
        </div>
        <div class="col-md-3">
          <div class="card stat-card bg-info text-white p-3 text-center">
            <i class="bi bi-briefcase fs-1 mb-2"></i>
            <h3 class="fw-bold">{{ stats.totalInternships }}</h3>
            <p class="mb-0">Total Internships</p>
          </div>
        </div>
        <div class="col-md-3">
          <div class="card stat-card bg-warning text-dark p-3 text-center">
            <i class="bi bi-file-earmark-text fs-1 mb-2"></i>
            <h3 class="fw-bold">{{ stats.totalApplications }}</h3>
            <p class="mb-0">Total Applications</p>
          </div>
        </div>
      </div>

      <div class="row g-4">
        <div class="col-md-4">
          <div class="card p-4">
            <h5 class="fw-bold mb-3">Internship Status</h5>
            <div class="d-flex justify-content-between mb-2">
              <span>Open</span>
              <span class="badge badge-open">{{ stats.openInternships }}</span>
            </div>
            <div class="d-flex justify-content-between">
              <span>Closed/Filled</span>
              <span class="badge badge-closed">{{ stats.totalInternships - stats.openInternships }}</span>
            </div>
          </div>
        </div>
        <div class="col-md-4">
          <div class="card p-4">
            <h5 class="fw-bold mb-3">Application Status</h5>
            <div class="d-flex justify-content-between mb-2">
              <span>Pending</span>
              <span class="badge badge-pending">{{ stats.pendingApplications }}</span>
            </div>
            <div class="d-flex justify-content-between mb-2">
              <span>Accepted</span>
              <span class="badge badge-accepted">{{ stats.acceptedApplications }}</span>
            </div>
            <div class="d-flex justify-content-between">
              <span>Rejected</span>
              <span class="badge badge-rejected">{{ stats.rejectedApplications }}</span>
            </div>
          </div>
        </div>
        <div class="col-md-4">
          <div class="card p-4">
            <h5 class="fw-bold mb-3">Quick Actions</h5>
            <a routerLink="/admin/users" class="btn btn-outline-primary w-100 mb-2">
              <i class="bi bi-people me-2"></i>Manage Users
            </a>
            <a routerLink="/admin/report" class="btn btn-outline-success w-100">
              <i class="bi bi-file-bar-graph me-2"></i>Generate Report
            </a>
          </div>
        </div>
      </div>
    }
  `
})
export class AdminDashboardComponent implements OnInit {
  stats: DashboardStats | null = null;

  constructor(private adminService: AdminService) {}

  ngOnInit(): void {
    this.adminService.getStats().subscribe(data => this.stats = data);
  }
}
