import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminService } from '../../services/admin.service';
import { ReportDto } from '../../models/models';

@Component({
  selector: 'app-report',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2 class="fw-bold mb-4"><i class="bi bi-file-bar-graph text-primary me-2"></i>Reports</h2>

    @if (report) {
      <div class="card mb-4">
        <div class="card-header bg-primary text-white">
          <h5 class="mb-0">{{ report.reportTitle }}</h5>
          <small>Generated: {{ report.generatedAt | date:'medium' }}</small>
        </div>
        <div class="card-body">
          <h5 class="fw-bold mb-3">Overall Statistics</h5>
          <div class="row g-3 mb-4">
            <div class="col-md-3">
              <div class="border rounded p-3 text-center">
                <h4 class="text-primary fw-bold">{{ report.stats.totalStudents }}</h4>
                <small class="text-muted">Students</small>
              </div>
            </div>
            <div class="col-md-3">
              <div class="border rounded p-3 text-center">
                <h4 class="text-success fw-bold">{{ report.stats.totalCompanies }}</h4>
                <small class="text-muted">Companies</small>
              </div>
            </div>
            <div class="col-md-3">
              <div class="border rounded p-3 text-center">
                <h4 class="text-info fw-bold">{{ report.stats.totalInternships }}</h4>
                <small class="text-muted">Internships</small>
              </div>
            </div>
            <div class="col-md-3">
              <div class="border rounded p-3 text-center">
                <h4 class="text-warning fw-bold">{{ report.stats.acceptedApplications }}</h4>
                <small class="text-muted">Selections</small>
              </div>
            </div>
          </div>

          <!-- Top Companies Table -->
          <h5 class="fw-bold mb-3">Top Companies</h5>
          <div class="table-responsive mb-4">
            <table class="table table-hover table-sm">
              <thead class="table-light">
                <tr>
                  <th>Company</th>
                  <th>Internships</th>
                  <th>Applications</th>
                  <th>Selections</th>
                </tr>
              </thead>
              <tbody>
                @for (company of report.topCompanies; track company.companyName) {
                  <tr>
                    <td class="fw-semibold">{{ company.companyName || 'N/A' }}</td>
                    <td>{{ company.internshipCount }}</td>
                    <td>{{ company.applicationCount }}</td>
                    <td><span class="badge bg-success">{{ company.selectionCount }}</span></td>
                  </tr>
                }
              </tbody>
            </table>
          </div>

          <!-- Department-wise Table -->
          <h5 class="fw-bold mb-3">Department-wise Breakdown</h5>
          <div class="table-responsive">
            <table class="table table-hover table-sm">
              <thead class="table-light">
                <tr>
                  <th>Department</th>
                  <th>Students</th>
                  <th>Applications</th>
                  <th>Selections</th>
                </tr>
              </thead>
              <tbody>
                @for (dept of report.departmentWise; track dept.department) {
                  <tr>
                    <td class="fw-semibold">{{ dept.department || 'Unassigned' }}</td>
                    <td>{{ dept.studentCount }}</td>
                    <td>{{ dept.applicationCount }}</td>
                    <td><span class="badge bg-success">{{ dept.selectionCount }}</span></td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </div>
      </div>
    } @else {
      <div class="text-center py-5">
        <div class="spinner-border text-primary" role="status"></div>
        <p class="text-muted mt-3">Generating report...</p>
      </div>
    }
  `
})
export class ReportComponent implements OnInit {
  report: ReportDto | null = null;

  constructor(private adminService: AdminService) {}

  ngOnInit(): void {
    this.adminService.getReport().subscribe(data => this.report = data);
  }
}
