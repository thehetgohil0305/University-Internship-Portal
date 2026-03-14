using InternshipPortal.Application.DTOs;
using InternshipPortal.Application.Interfaces;
using InternshipPortal.Domain.Entities;
using InternshipPortal.Domain.Enums;
using InternshipPortal.Domain.Interfaces;

namespace InternshipPortal.Application.Services
{
    public class DashboardService : IDashboardService
    {
        private readonly IUserRepository _userRepo;
        private readonly IInternshipRepository _internshipRepo;
        private readonly IApplicationRepository _appRepo;
        private readonly IRepository<StudentProfile> _studentRepo;
        private readonly IRepository<CompanyProfile> _companyRepo;

        public DashboardService(
            IUserRepository userRepo,
            IInternshipRepository internshipRepo,
            IApplicationRepository appRepo,
            IRepository<StudentProfile> studentRepo,
            IRepository<CompanyProfile> companyRepo)
        {
            _userRepo = userRepo;
            _internshipRepo = internshipRepo;
            _appRepo = appRepo;
            _studentRepo = studentRepo;
            _companyRepo = companyRepo;
        }

        public async Task<DashboardStatsDto> GetStatsAsync()
        {
            return new DashboardStatsDto
            {
                TotalStudents = await _userRepo.CountAsync(u => u.Role == UserRole.Student),
                TotalCompanies = await _userRepo.CountAsync(u => u.Role == UserRole.Company),
                TotalInternships = await _internshipRepo.CountAsync(),
                OpenInternships = await _internshipRepo.CountAsync(i => i.Status == InternshipStatus.Open),
                TotalApplications = await _appRepo.CountAsync(),
                PendingApplications = await _appRepo.CountAsync(a => a.Status == ApplicationStatus.Pending),
                AcceptedApplications = await _appRepo.CountAsync(a => a.Status == ApplicationStatus.Accepted),
                RejectedApplications = await _appRepo.CountAsync(a => a.Status == ApplicationStatus.Rejected)
            };
        }

        public async Task<ReportDto> GenerateReportAsync()
        {
            var stats = await GetStatsAsync();

            var companies = await _companyRepo.GetAllAsync();
            var allInternships = await _internshipRepo.GetAllAsync();
            var allApps = await _appRepo.GetAllAsync();
            var students = await _studentRepo.GetAllAsync();

            var topCompanies = companies.Select(c => new CompanyReportItemDto
            {
                CompanyName = c.CompanyName,
                InternshipCount = allInternships.Count(i => i.CompanyProfileId == c.Id),
                ApplicationCount = allApps.Count(a =>
                    allInternships.Any(i => i.Id == a.InternshipId && i.CompanyProfileId == c.Id)),
                SelectionCount = allApps.Count(a =>
                    a.Status == ApplicationStatus.Accepted &&
                    allInternships.Any(i => i.Id == a.InternshipId && i.CompanyProfileId == c.Id))
            }).OrderByDescending(c => c.InternshipCount).Take(10).ToList();

            var deptWise = students.GroupBy(s => s.Department).Select(g => new DepartmentReportItemDto
            {
                Department = g.Key,
                StudentCount = g.Count(),
                ApplicationCount = allApps.Count(a => g.Any(s => s.Id == a.StudentProfileId)),
                SelectionCount = allApps.Count(a =>
                    a.Status == ApplicationStatus.Accepted && g.Any(s => s.Id == a.StudentProfileId))
            }).OrderByDescending(d => d.StudentCount).ToList();

            return new ReportDto
            {
                ReportTitle = "Internship Management Portal - Summary Report",
                GeneratedAt = DateTime.UtcNow,
                Stats = stats,
                TopCompanies = topCompanies,
                DepartmentWise = deptWise
            };
        }
    }
}
