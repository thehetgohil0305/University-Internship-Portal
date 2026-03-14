import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApplicationService } from '../../services/application.service';
import { ApplicationDto } from '../../models/models';

@Component({
  selector: 'app-faculty-applications',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2 class="fw-bold mb-4"><i class="bi bi-file-earmark-text text-primary me-2"></i>All Applications (Faculty View)</h2>

    <div class="table-responsive">
      <table class="table table-hover">
        <thead class="table-light">
          <tr>
            <th>Student</th>
            <th>Email</th>
            <th>Internship</th>
            <th>Company</th>
            <th>Applied On</th>
            <th>Status</th>
            <th>Review Notes</th>
          </tr>
        </thead>
        <tbody>
          @for (app of applications; track app.id) {
            <tr>
              <td class="fw-semibold">{{ app.studentName }}</td>
              <td>{{ app.studentEmail }}</td>
              <td>{{ app.internshipTitle }}</td>
              <td>{{ app.companyName }}</td>
              <td>{{ app.createdAt | date:'mediumDate' }}</td>
              <td>
                <span class="badge" [class]="'badge-' + app.status.toLowerCase()">{{ app.status }}</span>
              </td>
              <td>{{ app.reviewNotes || '-' }}</td>
            </tr>
          }
        </tbody>
      </table>
    </div>

    @if (applications.length === 0) {
      <div class="text-center py-5">
        <i class="bi bi-inbox text-muted" style="font-size: 4rem;"></i>
        <p class="text-muted mt-3">No applications found.</p>
      </div>
    }
  `
})
export class FacultyApplicationsComponent implements OnInit {
  applications: ApplicationDto[] = [];

  constructor(private applicationService: ApplicationService) {}

  ngOnInit(): void {
    this.applicationService.getAll().subscribe(data => this.applications = data);
  }
}
