import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminService } from '../../services/admin.service';
import { UserDto } from '../../models/models';

@Component({
  selector: 'app-user-management',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2 class="fw-bold mb-4"><i class="bi bi-people-fill text-primary me-2"></i>User Management</h2>

    <div class="table-responsive">
      <table class="table table-hover">
        <thead class="table-light">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Status</th>
            <th>Registered</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          @for (user of users; track user.id) {
            <tr>
              <td>{{ user.id }}</td>
              <td class="fw-semibold">{{ user.fullName }}</td>
              <td>{{ user.email }}</td>
              <td><span class="badge bg-primary">{{ user.role }}</span></td>
              <td>
                <span class="badge" [class]="user.isActive ? 'bg-success' : 'bg-danger'">
                  {{ user.isActive ? 'Active' : 'Inactive' }}
                </span>
              </td>
              <td>{{ user.createdAt | date:'mediumDate' }}</td>
              <td>
                @if (user.role !== 'Admin') {
                  <button class="btn btn-sm"
                          [class]="user.isActive ? 'btn-outline-danger' : 'btn-outline-success'"
                          (click)="toggle(user.id)">
                    {{ user.isActive ? 'Deactivate' : 'Activate' }}
                  </button>
                }
              </td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `
})
export class UserManagementComponent implements OnInit {
  users: UserDto[] = [];

  constructor(private adminService: AdminService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.adminService.getUsers().subscribe(data => this.users = data);
  }

  toggle(id: number): void {
    this.adminService.toggleUser(id).subscribe(() => this.load());
  }
}
