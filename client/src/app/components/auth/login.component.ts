import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="row justify-content-center">
      <div class="col-md-5">
        <div class="card mt-5">
          <div class="card-header bg-primary text-white text-center py-3">
            <h4 class="mb-0"><i class="bi bi-box-arrow-in-right me-2"></i>Sign In</h4>
          </div>
          <div class="card-body p-4">
            @if (error) {
              <div class="alert alert-danger">{{ error }}</div>
            }
            <form (ngSubmit)="onSubmit()">
              <div class="mb-3">
                <label class="form-label fw-semibold">Email</label>
                <input type="email" class="form-control" [(ngModel)]="email" name="email" required
                       placeholder="Enter your email">
              </div>
              <div class="mb-3">
                <label class="form-label fw-semibold">Password</label>
                <input type="password" class="form-control" [(ngModel)]="password" name="password" required
                       placeholder="Enter your password">
              </div>
              <button type="submit" class="btn btn-primary w-100" [disabled]="loading">
                @if (loading) {
                  <span class="spinner-border spinner-border-sm me-2"></span>
                }
                Sign In
              </button>
            </form>
            <p class="text-center mt-3 mb-0">
              Don't have an account? <a routerLink="/register">Register here</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  `
})
export class LoginComponent {
  email = '';
  password = '';
  error = '';
  loading = false;

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit(): void {
    this.loading = true;
    this.error = '';
    this.authService.login({ email: this.email, password: this.password }).subscribe({
      next: (res) => {
        this.loading = false;
        this.navigateByRole(res.role);
      },
      error: (err) => {
        this.loading = false;
        this.error = err.error?.message || 'Login failed. Please try again.';
      }
    });
  }

  private navigateByRole(role: string): void {
    switch (role) {
      case 'Admin': this.router.navigate(['/admin/dashboard']); break;
      case 'Company': this.router.navigate(['/company/internships']); break;
      case 'Student': this.router.navigate(['/internships']); break;
      case 'Faculty': this.router.navigate(['/faculty/dashboard']); break;
      default: this.router.navigate(['/']);
    }
  }
}
