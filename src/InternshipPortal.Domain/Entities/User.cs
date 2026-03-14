using InternshipPortal.Domain.Enums;

namespace InternshipPortal.Domain.Entities
{
    public class User : BaseEntity
    {
        public string FullName { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string PasswordHash { get; set; } = string.Empty;
        public UserRole Role { get; set; }
        public bool IsActive { get; set; } = true;

        // Navigation properties
        public StudentProfile? StudentProfile { get; set; }
        public CompanyProfile? CompanyProfile { get; set; }
        public FacultyProfile? FacultyProfile { get; set; }
    }
}
