import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApplicationService } from '../../services/application.service';
import { ApplicationDto } from '../../models/models';

@Component({
  selector: 'app-my-applications',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2 class="fw-bold mb-4"><i class="bi bi-file-earmark-text text-primary me-2"></i>My Applications</h2>

    <div class="table-responsive">
      <table class="table table-hover">
        <thead class="table-light">
          <tr>
            <th>Internship</th>
            <th>Company</th>
            <th>Applied On</th>
            <th>Status</th>
            <th>Review Notes</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          @for (app of applications; track app.id) {
            <tr>
              <td class="fw-semibold">{{ app.internshipTitle }}</td>
              <td>{{ app.companyName }}</td>
              <td>{{ app.createdAt | date:'mediumDate' }}</td>
              <td>
                <span class="badge" [class]="'badge-' + app.status.toLowerCase()">{{ app.status }}</span>
              </td>
              <td>{{ app.reviewNotes || '-' }}</td>
              <td>
                @if (app.status === 'Pending') {
                  <button class="btn btn-outline-danger btn-sm" (click)="withdraw(app.id)">
                    <i class="bi bi-x-circle me-1"></i>Withdraw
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
        <p class="text-muted mt-3">You haven't applied to any internships yet.</p>
      </div>
    }
  `
})
export class MyApplicationsComponent implements OnInit {
  applications: ApplicationDto[] = [];

  constructor(private applicationService: ApplicationService) {}

  ngOnInit(): void {
    this.loadApplications();
  }

  loadApplications(): void {
    this.applicationService.getMyApplications().subscribe(data => this.applications = data);
  }

  withdraw(id: number): void {
    if (confirm('Are you sure you want to withdraw this application?')) {
      this.applicationService.withdraw(id).subscribe(() => this.loadApplications());
    }
  }
}
