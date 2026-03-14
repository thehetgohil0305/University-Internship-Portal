namespace InternshipPortal.Domain.Entities
{
    public class CompanyProfile : BaseEntity
    {
        public int UserId { get; set; }
        public string CompanyName { get; set; } = string.Empty;
        public string Industry { get; set; } = string.Empty;
        public string? Website { get; set; }
        public string? Description { get; set; }
        public string? Address { get; set; }
        public string? ContactPhone { get; set; }
        public string? LogoUrl { get; set; }

        // Navigation properties
        public User User { get; set; } = null!;
        public ICollection<Internship> Internships { get; set; } = new List<Internship>();
    }
}
