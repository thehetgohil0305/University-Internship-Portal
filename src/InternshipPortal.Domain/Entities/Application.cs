using InternshipPortal.Domain.Enums;

namespace InternshipPortal.Domain.Entities
{
    public class Application : BaseEntity
    {
        public int StudentProfileId { get; set; }
        public int InternshipId { get; set; }
        public string? CoverLetter { get; set; }
        public ApplicationStatus Status { get; set; } = ApplicationStatus.Pending;
        public string? ReviewNotes { get; set; }
        public DateTime? ReviewedAt { get; set; }

        // Navigation properties
        public StudentProfile StudentProfile { get; set; } = null!;
        public Internship Internship { get; set; } = null!;
    }
}
