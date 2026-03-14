import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <nav class="navbar navbar-expand-lg navbar-dark bg-primary">
      <div class="container-fluid">
        <a class="navbar-brand fw-bold" routerLink="/">
          <i class="bi bi-briefcase-fill me-2"></i>Internship Portal
        </a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav me-auto">
            <li class="nav-item">
              <a class="nav-link" routerLink="/internships" routerLinkActive="active">
                <i class="bi bi-list-ul me-1"></i>Internships
              </a>
            </li>

            <!-- Student Links -->
            @if (auth.hasRole('Student')) {
              <li class="nav-item">
                <a class="nav-link" routerLink="/student/applications" routerLinkActive="active">
                  <i class="bi bi-file-earmark-text me-1"></i>My Applications
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link" routerLink="/student/profile" routerLinkActive="active">
                  <i class="bi bi-person me-1"></i>Profile
                </a>
              </li>
            }

            <!-- Company Links -->
            @if (auth.hasRole('Company')) {
              <li class="nav-item">
                <a class="nav-link" routerLink="/company/internships" routerLinkActive="active">
                  <i class="bi bi-building me-1"></i>My Internships
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link" routerLink="/company/profile" routerLinkActive="active">
                  <i class="bi bi-person me-1"></i>Profile
                </a>
              </li>
            }

            <!-- Faculty Links -->
            @if (auth.hasRole('Faculty')) {
              <li class="nav-item">
                <a class="nav-link" routerLink="/faculty/dashboard" routerLinkActive="active">
                  <i class="bi bi-speedometer2 me-1"></i>Dashboard
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link" routerLink="/faculty/applications" routerLinkActive="active">
                  <i class="bi bi-file-earmark-text me-1"></i>Applications
                </a>
              </li>
            }

            <!-- Admin Links -->
            @if (auth.hasRole('Admin')) {
              <li class="nav-item">
                <a class="nav-link" routerLink="/admin/dashboard" routerLinkActive="active">
                  <i class="bi bi-speedometer2 me-1"></i>Dashboard
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link" routerLink="/admin/users" routerLinkActive="active">
                  <i class="bi bi-people me-1"></i>Users
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link" routerLink="/admin/report" routerLinkActive="active">
                  <i class="bi bi-file-bar-graph me-1"></i>Reports
                </a>
              </li>
            }
          </ul>

          <ul class="navbar-nav">
            @if (auth.isLoggedIn) {
              <li class="nav-item">
                <span class="nav-link text-light">
                  <i class="bi bi-person-circle me-1"></i>{{ auth.currentUser?.fullName }}
                  <span class="badge bg-light text-primary ms-1">{{ auth.currentUser?.role }}</span>
                </span>
              </li>
              <li class="nav-item">
                <a class="nav-link" style="cursor:pointer" (click)="logout()">
                  <i class="bi bi-box-arrow-right me-1"></i>Logout
                </a>
              </li>
            } @else {
              <li class="nav-item">
                <a class="nav-link" routerLink="/login" routerLinkActive="active">
                  <i class="bi bi-box-arrow-in-right me-1"></i>Login
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link" routerLink="/register" routerLinkActive="active">
                  <i class="bi bi-person-plus me-1"></i>Register
                </a>
              </li>
            }
          </ul>
        </div>
      </div>
    </nav>
  `
})
export class NavbarComponent {
  constructor(public auth: AuthService) {}

  logout(): void {
    this.auth.logout();
  }
}
