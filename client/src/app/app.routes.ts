import { Routes } from '@angular/router';
import { authGuard, roleGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./components/home/home.component').then(m => m.HomeComponent) },
  { path: 'login', loadComponent: () => import('./components/auth/login.component').then(m => m.LoginComponent) },
  { path: 'register', loadComponent: () => import('./components/auth/register.component').then(m => m.RegisterComponent) },

  // Internships
  { path: 'internships', loadComponent: () => import('./components/internships/internship-list.component').then(m => m.InternshipListComponent) },
  { path: 'internships/:id', loadComponent: () => import('./components/internships/internship-detail.component').then(m => m.InternshipDetailComponent) },

  // Student routes
  {
    path: 'student',
    canActivate: [authGuard, roleGuard('Student')],
    children: [
      { path: 'profile', loadComponent: () => import('./components/student/student-profile.component').then(m => m.StudentProfileComponent) },
      { path: 'applications', loadComponent: () => import('./components/student/my-applications.component').then(m => m.MyApplicationsComponent) },
    ]
  },

  // Company routes
  {
    path: 'company',
    canActivate: [authGuard, roleGuard('Company')],
    children: [
      { path: 'profile', loadComponent: () => import('./components/company/company-profile.component').then(m => m.CompanyProfileComponent) },
      { path: 'internships', loadComponent: () => import('./components/company/company-internships.component').then(m => m.CompanyInternshipsComponent) },
      { path: 'internships/new', loadComponent: () => import('./components/company/create-internship.component').then(m => m.CreateInternshipComponent) },
      { path: 'applications/:internshipId', loadComponent: () => import('./components/company/manage-applications.component').then(m => m.ManageApplicationsComponent) },
    ]
  },

  // Faculty routes
  {
    path: 'faculty',
    canActivate: [authGuard, roleGuard('Faculty')],
    children: [
      { path: 'dashboard', loadComponent: () => import('./components/faculty/faculty-dashboard.component').then(m => m.FacultyDashboardComponent) },
      { path: 'applications', loadComponent: () => import('./components/faculty/faculty-applications.component').then(m => m.FacultyApplicationsComponent) },
    ]
  },

  // Admin routes
  {
    path: 'admin',
    canActivate: [authGuard, roleGuard('Admin')],
    children: [
      { path: 'dashboard', loadComponent: () => import('./components/admin/admin-dashboard.component').then(m => m.AdminDashboardComponent) },
      { path: 'users', loadComponent: () => import('./components/admin/user-management.component').then(m => m.UserManagementComponent) },
      { path: 'report', loadComponent: () => import('./components/admin/report.component').then(m => m.ReportComponent) },
    ]
  },

  { path: '**', redirectTo: '' }
];
