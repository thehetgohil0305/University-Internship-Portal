namespace InternshipPortal.Domain.Entities
{
    public class StudentProfile : BaseEntity
    {
        public int UserId { get; set; }
        public string University { get; set; } = string.Empty;
        public string Department { get; set; } = string.Empty;
        public string StudentId { get; set; } = string.Empty;
        public double GPA { get; set; }
        public int GraduationYear { get; set; }
        public string? ResumeUrl { get; set; }
        public string? Skills { get; set; }
        public string? Phone { get; set; }

        // Navigation properties
        public User User { get; set; } = null!;
        public ICollection<Application> Applications { get; set; } = new List<Application>();
    }
}
