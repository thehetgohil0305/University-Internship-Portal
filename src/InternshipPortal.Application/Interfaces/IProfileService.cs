using InternshipPortal.Application.DTOs;

namespace InternshipPortal.Application.Interfaces
{
    public interface IProfileService
    {
        Task<StudentProfileDto?> GetStudentProfileAsync(int userId);
        Task<StudentProfileDto> UpdateStudentProfileAsync(int userId, UpdateStudentProfileDto dto);
        Task<CompanyProfileDto?> GetCompanyProfileAsync(int userId);
        Task<CompanyProfileDto> UpdateCompanyProfileAsync(int userId, UpdateCompanyProfileDto dto);
        Task<FacultyProfileDto?> GetFacultyProfileAsync(int userId);
        Task<IEnumerable<UserDto>> GetAllUsersAsync();
        Task<UserDto> ToggleUserActiveAsync(int userId);
    }
}
