namespace InternshipPortal.Domain.Entities
{
    public class FacultyProfile : BaseEntity
    {
        public int UserId { get; set; }
        public string Department { get; set; } = string.Empty;
        public string Designation { get; set; } = string.Empty;
        public string? Specialization { get; set; }
        public string? Phone { get; set; }

        // Navigation properties
        public User User { get; set; } = null!;
    }
}
