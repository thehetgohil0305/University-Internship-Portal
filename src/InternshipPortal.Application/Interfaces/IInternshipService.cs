using InternshipPortal.Application.DTOs;

namespace InternshipPortal.Application.Interfaces
{
    public interface IInternshipService
    {
        Task<IEnumerable<InternshipDto>> GetAllAsync();
        Task<IEnumerable<InternshipDto>> GetOpenAsync();
        Task<InternshipDto?> GetByIdAsync(int id);
        Task<IEnumerable<InternshipDto>> GetByCompanyAsync(int companyProfileId);
        Task<InternshipDto> CreateAsync(int companyProfileId, CreateInternshipDto dto);
        Task<InternshipDto> UpdateAsync(int id, int companyProfileId, UpdateInternshipDto dto);
        Task DeleteAsync(int id, int companyProfileId);
        Task CloseAsync(int id, int companyProfileId);
    }
}
