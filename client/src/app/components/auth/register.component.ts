import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="row justify-content-center">
      <div class="col-md-6">
        <div class="card mt-4">
          <div class="card-header bg-primary text-white text-center py-3">
            <h4 class="mb-0"><i class="bi bi-person-plus me-2"></i>Create Account</h4>
          </div>
          <div class="card-body p-4">
            @if (error) {
              <div class="alert alert-danger">{{ error }}</div>
            }
            <form (ngSubmit)="onSubmit()">
              <div class="mb-3">
                <label class="form-label fw-semibold">Full Name</label>
                <input type="text" class="form-control" [(ngModel)]="fullName" name="fullName" required
                       placeholder="Enter your full name">
              </div>
              <div class="mb-3">
                <label class="form-label fw-semibold">Email</label>
                <input type="email" class="form-control" [(ngModel)]="email" name="email" required
                       placeholder="Enter your email">
              </div>
              <div class="mb-3">
                <label class="form-label fw-semibold">Password</label>
                <input type="password" class="form-control" [(ngModel)]="password" name="password" required
                       placeholder="Minimum 6 characters">
              </div>
              <div class="mb-3">
                <label class="form-label fw-semibold">Register As</label>
                <select class="form-select" [(ngModel)]="role" name="role" required>
                  <option [ngValue]="2">Student</option>
                  <option [ngValue]="1">Company</option>
                  <option [ngValue]="3">Faculty</option>
                </select>
              </div>
              <button type="submit" class="btn btn-primary w-100" [disabled]="loading">
                @if (loading) {
                  <span class="spinner-border spinner-border-sm me-2"></span>
                }
                Create Account
              </button>
            </form>
            <p class="text-center mt-3 mb-0">
              Already have an account? <a routerLink="/login">Sign in here</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  `
})
export class RegisterComponent {
  fullName = '';
  email = '';
  password = '';
  role = 2; // Default: Student
  error = '';
  loading = false;

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit(): void {
    this.loading = true;
    this.error = '';
    this.authService.register({
      fullName: this.fullName,
      email: this.email,
      password: this.password,
      role: this.role
    }).subscribe({
      next: (res) => {
        this.loading = false;
        switch (res.role) {
          case 'Admin': this.router.navigate(['/admin/dashboard']); break;
          case 'Company': this.router.navigate(['/company/profile']); break;
          case 'Student': this.router.navigate(['/student/profile']); break;
          case 'Faculty': this.router.navigate(['/faculty/dashboard']); break;
          default: this.router.navigate(['/']);
        }
      },
      error: (err) => {
        this.loading = false;
        this.error = err.error?.message || 'Registration failed.';
      }
    });
  }
}
