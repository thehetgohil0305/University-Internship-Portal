using InternshipPortal.Domain.Enums;

namespace InternshipPortal.Application.DTOs
{
    // ── Auth DTOs ──
    public class RegisterDto
    {
        public string FullName { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string Password { get; set; } = string.Empty;
        public UserRole Role { get; set; }
    }

    public class LoginDto
    {
        public string Email { get; set; } = string.Empty;
        public string Password { get; set; } = string.Empty;
    }

    public class AuthResponseDto
    {
        public string Token { get; set; } = string.Empty;
        public string FullName { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string Role { get; set; } = string.Empty;
        public int UserId { get; set; }
    }

    // ── User DTOs ──
    public class UserDto
    {
        public int Id { get; set; }
        public string FullName { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string Role { get; set; } = string.Empty;
        public bool IsActive { get; set; }
        public DateTime CreatedAt { get; set; }
    }

    // ── Student DTOs ──
    public class StudentProfileDto
    {
        public int Id { get; set; }
        public int UserId { get; set; }
        public string FullName { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string University { get; set; } = string.Empty;
        public string Department { get; set; } = string.Empty;
        public string StudentId { get; set; } = string.Empty;
        public double GPA { get; set; }
        public int GraduationYear { get; set; }
        public string? ResumeUrl { get; set; }
        public string? Skills { get; set; }
        public string? Phone { get; set; }
    }

    public class UpdateStudentProfileDto
    {
        public string University { get; set; } = string.Empty;
        public string Department { get; set; } = string.Empty;
        public string StudentId { get; set; } = string.Empty;
        public double GPA { get; set; }
        public int GraduationYear { get; set; }
        public string? ResumeUrl { get; set; }
        public string? Skills { get; set; }
        public string? Phone { get; set; }
    }

    // ── Company DTOs ──
    public class CompanyProfileDto
    {
        public int Id { get; set; }
        public int UserId { get; set; }
        public string CompanyName { get; set; } = string.Empty;
        public string Industry { get; set; } = string.Empty;
        public string? Website { get; set; }
        public string? Description { get; set; }
        public string? Address { get; set; }
        public string? ContactPhone { get; set; }
        public string? LogoUrl { get; set; }
    }

    public class UpdateCompanyProfileDto
    {
        public string CompanyName { get; set; } = string.Empty;
        public string Industry { get; set; } = string.Empty;
        public string? Website { get; set; }
        public string? Description { get; set; }
        public string? Address { get; set; }
        public string? ContactPhone { get; set; }
        public string? LogoUrl { get; set; }
    }

    // ── Faculty DTOs ──
    public class FacultyProfileDto
    {
        public int Id { get; set; }
        public int UserId { get; set; }
        public string FullName { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string Department { get; set; } = string.Empty;
        public string Designation { get; set; } = string.Empty;
        public string? Specialization { get; set; }
        public string? Phone { get; set; }
    }

    // ── Internship DTOs ──
    public class InternshipDto
    {
        public int Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public string CompanyName { get; set; } = string.Empty;
        public string Location { get; set; } = string.Empty;
        public string Department { get; set; } = string.Empty;
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
        public DateTime ApplicationDeadline { get; set; }
        public int MaxApplicants { get; set; }
        public string? Stipend { get; set; }
        public string? RequiredSkills { get; set; }
        public string? EligibilityCriteria { get; set; }
        public string Status { get; set; } = string.Empty;
        public int ApplicationCount { get; set; }
        public DateTime CreatedAt { get; set; }
    }

    public class CreateInternshipDto
    {
        public string Title { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public string Location { get; set; } = string.Empty;
        public string Department { get; set; } = string.Empty;
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
        public DateTime ApplicationDeadline { get; set; }
        public int MaxApplicants { get; set; }
        public string? Stipend { get; set; }
        public string? RequiredSkills { get; set; }
        public string? EligibilityCriteria { get; set; }
    }

    public class UpdateInternshipDto
    {
        public string Title { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public string Location { get; set; } = string.Empty;
        public string Department { get; set; } = string.Empty;
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
        public DateTime ApplicationDeadline { get; set; }
        public int MaxApplicants { get; set; }
        public string? Stipend { get; set; }
        public string? RequiredSkills { get; set; }
        public string? EligibilityCriteria { get; set; }
    }

    // ── Application DTOs ──
    public class ApplicationDto
    {
        public int Id { get; set; }
        public int StudentProfileId { get; set; }
        public string StudentName { get; set; } = string.Empty;
        public string StudentEmail { get; set; } = string.Empty;
        public int InternshipId { get; set; }
        public string InternshipTitle { get; set; } = string.Empty;
        public string CompanyName { get; set; } = string.Empty;
        public string? CoverLetter { get; set; }
        public string Status { get; set; } = string.Empty;
        public string? ReviewNotes { get; set; }
        public DateTime? ReviewedAt { get; set; }
        public DateTime CreatedAt { get; set; }
    }

    public class CreateApplicationDto
    {
        public int InternshipId { get; set; }
        public string? CoverLetter { get; set; }
    }

    public class UpdateApplicationStatusDto
    {
        public ApplicationStatus Status { get; set; }
        public string? ReviewNotes { get; set; }
    }

    // ── Dashboard / Report DTOs ──
    public class DashboardStatsDto
    {
        public int TotalStudents { get; set; }
        public int TotalCompanies { get; set; }
        public int TotalInternships { get; set; }
        public int OpenInternships { get; set; }
        public int TotalApplications { get; set; }
        public int PendingApplications { get; set; }
        public int AcceptedApplications { get; set; }
        public int RejectedApplications { get; set; }
    }

    public class ReportDto
    {
        public string ReportTitle { get; set; } = string.Empty;
        public DateTime GeneratedAt { get; set; } = DateTime.UtcNow;
        public DashboardStatsDto Stats { get; set; } = new();
        public List<CompanyReportItemDto> TopCompanies { get; set; } = new();
        public List<DepartmentReportItemDto> DepartmentWise { get; set; } = new();
    }

    public class CompanyReportItemDto
    {
        public string CompanyName { get; set; } = string.Empty;
        public int InternshipCount { get; set; }
        public int ApplicationCount { get; set; }
        public int SelectionCount { get; set; }
    }

    public class DepartmentReportItemDto
    {
        public string Department { get; set; } = string.Empty;
        public int StudentCount { get; set; }
        public int ApplicationCount { get; set; }
        public int SelectionCount { get; set; }
    }
}
