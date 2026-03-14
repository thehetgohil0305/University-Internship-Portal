# University Internship Management Portal

A full-stack web application where companies post internship openings, students apply, faculty track applications and selections, and admins monitor statistics and generate reports.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Backend API** | ASP.NET Core 8 WebAPI |
| **Frontend** | Angular 17 (Standalone Components) |
| **Database** | SQL Server + Entity Framework Core |
| **Authentication** | JWT Role-based (Admin, Company, Student, Faculty) |
| **Architecture** | Clean Architecture (4-layer) |
| **Deployment** | Docker Compose |

## Project Structure (Clean Architecture)

```
InternshipPortal/
├── src/
│   ├── InternshipPortal.Domain/          # Entities, Enums, Interfaces
│   ├── InternshipPortal.Application/     # DTOs, Service Interfaces & Implementations
│   ├── InternshipPortal.Infrastructure/  # EF Core DbContext, Repositories, Token Service
│   └── InternshipPortal.WebAPI/          # Controllers, Program.cs, JWT Config
├── client/                               # Angular 17 Frontend
│   └── src/app/
│       ├── components/                   # UI Components (auth, admin, student, company, faculty)
│       ├── services/                     # HTTP Services
│       ├── models/                       # TypeScript Interfaces
│       ├── guards/                       # Route Guards
│       └── interceptors/                 # HTTP Interceptors (JWT)
├── docker-compose.yml
├── Dockerfile.api
├── Dockerfile.client
└── nginx.conf
```

## Features by Role

### Student
- Register & login
- Update profile (university, GPA, skills, resume)
- Browse open internships
- Apply to internships with cover letter
- View application status
- Withdraw pending applications

### Company
- Register & login
- Update company profile
- Post new internships
- View / close / delete internships
- Manage applications (shortlist, accept, reject)

### Faculty
- View dashboard with statistics
- View all applications across students
- Track internship placements

### Admin
- Dashboard with system-wide statistics
- Manage users (activate/deactivate)
- Generate reports (company-wise, department-wise)

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | - | Register new user |
| POST | `/api/auth/login` | - | Login |
| GET | `/api/internships` | - | List all internships |
| GET | `/api/internships/open` | - | List open internships |
| GET | `/api/internships/{id}` | - | Get internship details |
| GET | `/api/internships/company` | Company | My internships |
| POST | `/api/internships` | Company | Create internship |
| PUT | `/api/internships/{id}` | Company | Update internship |
| DELETE | `/api/internships/{id}` | Company | Delete internship |
| PATCH | `/api/internships/{id}/close` | Company | Close internship |
| POST | `/api/applications` | Student | Apply to internship |
| GET | `/api/applications/my` | Student | My applications |
| GET | `/api/applications/internship/{id}` | Company/Faculty/Admin | Applications by internship |
| GET | `/api/applications` | Faculty/Admin | All applications |
| PATCH | `/api/applications/{id}/status` | Company/Admin | Update status |
| PATCH | `/api/applications/{id}/withdraw` | Student | Withdraw application |
| GET | `/api/profile/student` | Student | Get student profile |
| PUT | `/api/profile/student` | Student | Update student profile |
| GET | `/api/profile/company` | Company | Get company profile |
| PUT | `/api/profile/company` | Company | Update company profile |
| GET | `/api/admin/stats` | Admin/Faculty | Dashboard statistics |
| GET | `/api/admin/report` | Admin | Generate report |
| GET | `/api/admin/users` | Admin | List all users |
| PATCH | `/api/admin/users/{id}/toggle` | Admin | Toggle user active status |

## Getting Started

### Prerequisites
- .NET 8 SDK
- Node.js 18+
- SQL Server (or Docker)

### Option 1: Docker Compose (Recommended)

```bash
docker-compose up --build
```

- **Frontend**: http://localhost:4200
- **API + Swagger**: http://localhost:5000/swagger
- **SQL Server**: localhost:1433

### Option 2: Manual Setup

**Backend:**
```bash
cd src/InternshipPortal.WebAPI
dotnet restore
dotnet ef database update --project ../InternshipPortal.Infrastructure
dotnet run
```

**Frontend:**
```bash
cd client
npm install
ng serve
```

### Default Admin Credentials
- **Email**: admin@internshipportal.com
- **Password**: Admin@123

## Topics Covered

1. **ASP.NET Core WebAPI** - RESTful API with controllers, model binding, action results
2. **Angular Components & Routing** - Standalone components, lazy loading, route guards, reactive forms
3. **EF Core CRUD** - DbContext, migrations, repository pattern, LINQ queries
4. **Role-based Authentication** - JWT tokens, `[Authorize(Roles)]`, claims-based auth, Angular interceptors
5. **Clean Architecture** - Domain → Application → Infrastructure → WebAPI layering
6. **Docker Deployment** - Multi-stage builds, docker-compose with SQL Server, Angular nginx config
