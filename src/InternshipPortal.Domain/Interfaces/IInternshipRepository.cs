using InternshipPortal.Domain.Entities;

namespace InternshipPortal.Domain.Interfaces
{
    public interface IInternshipRepository : IRepository<Internship>
    {
        Task<IEnumerable<Internship>> GetByCompanyAsync(int companyProfileId);
        Task<IEnumerable<Internship>> GetOpenInternshipsAsync();
        Task<Internship?> GetWithApplicationsAsync(int id);
    }
}
