import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ApplicationService } from '../../services/application.service';
import { ApplicationDto, UpdateApplicationStatusDto } from '../../models/models';

@Component({
  selector: 'app-manage-applications',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h2 class="fw-bold mb-4"><i class="bi bi-people-fill text-primary me-2"></i>Manage Applications</h2>

    <div class="table-responsive">
      <table class="table table-hover">
        <thead class="table-light">
          <tr>
            <th>Student</th>
            <th>Email</th>
            <th>Applied On</th>
            <th>Cover Letter</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          @for (app of applications; track app.id) {
            <tr>
              <td class="fw-semibold">{{ app.studentName }}</td>
              <td>{{ app.studentEmail }}</td>
              <td>{{ app.createdAt | date:'mediumDate' }}</td>
              <td>{{ app.coverLetter ? (app.coverLetter | slice:0:50) + '...' : '-' }}</td>
              <td>
                <span class="badge" [class]="'badge-' + app.status.toLowerCase()">{{ app.status }}</span>
              </td>
              <td>
                @if (app.status === 'Pending') {
                  <button class="btn btn-outline-info btn-sm me-1" (click)="updateStatus(app.id, 1, 'Shortlisted')">
                    <i class="bi bi-star me-1"></i>Shortlist
                  </button>
                }
                @if (app.status === 'Pending' || app.status === 'Shortlisted') {
                  <button class="btn btn-outline-success btn-sm me-1" (click)="updateStatus(app.id, 2, 'Accepted')">
                    <i class="bi bi-check-circle me-1"></i>Accept
                  </button>
                  <button class="btn btn-outline-danger btn-sm" (click)="updateStatus(app.id, 3, 'Rejected')">
                    <i class="bi bi-x-circle me-1"></i>Reject
                  </button>
                }
              </td>
            </tr>
          }
        </tbody>
      </table>
    </div>

    @if (applications.length === 0) {
      <div class="text-center py-5">
        <i class="bi bi-inbox text-muted" style="font-size: 4rem;"></i>
        <p class="text-muted mt-3">No applications received yet.</p>
      </div>
    }
  `
})
export class ManageApplicationsComponent implements OnInit {
  applications: ApplicationDto[] = [];
  internshipId = 0;

  constructor(
    private route: ActivatedRoute,
    private applicationService: ApplicationService
  ) {}

  ngOnInit(): void {
    this.internshipId = Number(this.route.snapshot.paramMap.get('internshipId'));
    this.load();
  }

  load(): void {
    this.applicationService.getByInternship(this.internshipId).subscribe(data => this.applications = data);
  }

  updateStatus(id: number, status: number, label: string): void {
    if (confirm(`Mark this application as ${label}?`)) {
      const dto: UpdateApplicationStatusDto = { status, reviewNotes: `Status changed to ${label}` };
      this.applicationService.updateStatus(id, dto).subscribe(() => this.load());
    }
  }
}
