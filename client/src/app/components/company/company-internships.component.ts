import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { Location } from '@angular/common';
import { InternshipService } from '../../services/internship.service';
import { InternshipDto } from '../../models/models';

@Component({
  selector: 'app-company-internships',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h2 class="fw-bold mb-0"><i class="bi bi-briefcase-fill text-primary me-2"></i>My Internships</h2>
      <a routerLink="/company/internships/new" class="btn btn-primary">
        <i class="bi bi-plus-circle me-2"></i>Post New Internship
      </a>
    </div>

    <div class="table-responsive">
      <table class="table table-hover">
        <thead class="table-light">
          <tr>
            <th>Title</th>
            <th>Department</th>
            <th>Location</th>
            <th>Deadline</th>
            <th>Applications</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          @for (internship of internships; track internship.id) {
            <tr>
              <td class="fw-semibold">{{ internship.title }}</td>
              <td>{{ internship.department }}</td>
              <td>{{ internship.location }}</td>
              <td>{{ internship.applicationDeadline | date:'mediumDate' }}</td>
              <td><span class="badge bg-info">{{ internship.applicationCount }}</span></td>
              <td>
                <span class="badge" [class]="'badge-' + internship.status.toLowerCase()">{{ internship.status }}</span>
              </td>
              <td>
                <a [routerLink]="['/company/applications', internship.id]" class="btn btn-outline-primary btn-sm me-1">
                  <i class="bi bi-people"></i>
                </a>
                @if (internship.status === 'Open') {
                  <button class="btn btn-outline-warning btn-sm me-1" (click)="close(internship.id)">
                    <i class="bi bi-lock"></i>
                  </button>
                }
                <button class="btn btn-outline-danger btn-sm" (click)="delete(internship.id)">
                  <i class="bi bi-trash"></i>
                </button>
              </td>
            </tr>
          }
        </tbody>
      </table>
    </div>

    @if (internships.length === 0) {
      <div class="text-center py-5">
        <i class="bi bi-inbox text-muted" style="font-size: 4rem;"></i>
        <p class="text-muted mt-3">You haven't posted any internships yet.</p>
        <a routerLink="/company/internships/new" class="btn btn-primary">Post Your First Internship</a>
      </div>
    }
  `
})
export class CompanyInternshipsComponent implements OnInit {
  internships: InternshipDto[] = [];

  constructor(
    private internshipService: InternshipService,
    private router: Router,
    private location: Location
  ) {}

  ngOnInit(): void {
    // Check if a new internship was just created via navigation state
    const state = this.location.getState() as any;
    if (state?.newInternship) {
      this.internships.unshift(state.newInternship);
    }
    this.load();
  }

  load(): void {
    this.internshipService.getMyInternships().subscribe(data => this.internships = data);
  }

  close(id: number): void {
    if (confirm('Close this internship? No more applications will be accepted.')) {
      this.internshipService.close(id).subscribe(() => this.load());
    }
  }

  delete(id: number): void {
    if (confirm('Delete this internship? This cannot be undone.')) {
      this.internshipService.delete(id).subscribe(() => this.load());
    }
  }
}
