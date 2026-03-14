using InternshipPortal.Application.DTOs;

namespace InternshipPortal.Application.Interfaces
{
    public interface IApplicationService
    {
        Task<ApplicationDto> ApplyAsync(int studentProfileId, CreateApplicationDto dto);
        Task<IEnumerable<ApplicationDto>> GetByStudentAsync(int studentProfileId);
        Task<IEnumerable<ApplicationDto>> GetByInternshipAsync(int internshipId);
        Task<IEnumerable<ApplicationDto>> GetAllAsync();
        Task<ApplicationDto> UpdateStatusAsync(int applicationId, UpdateApplicationStatusDto dto);
        Task WithdrawAsync(int applicationId, int studentProfileId);
    }
}
