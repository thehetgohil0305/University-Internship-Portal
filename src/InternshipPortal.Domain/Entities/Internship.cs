using InternshipPortal.Domain.Enums;

namespace InternshipPortal.Domain.Entities
{
    public class Internship : BaseEntity
    {
        public int CompanyProfileId { get; set; }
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
        public InternshipStatus Status { get; set; } = InternshipStatus.Open;

        // Navigation properties
        public CompanyProfile CompanyProfile { get; set; } = null!;
        public ICollection<Application> Applications { get; set; } = new List<Application>();
    }
}
