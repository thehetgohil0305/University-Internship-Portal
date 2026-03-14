using InternshipPortal.Domain.Entities;

namespace InternshipPortal.Domain.Interfaces
{
    public interface IApplicationRepository : IRepository<Application>
    {
        Task<IEnumerable<Application>> GetByStudentAsync(int studentProfileId);
        Task<IEnumerable<Application>> GetByInternshipAsync(int internshipId);
        Task<Application?> GetWithDetailsAsync(int id);
        Task<bool> HasAppliedAsync(int studentProfileId, int internshipId);
    }
}
