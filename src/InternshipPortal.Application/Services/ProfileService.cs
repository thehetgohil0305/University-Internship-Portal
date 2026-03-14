using InternshipPortal.Application.DTOs;
using InternshipPortal.Application.Interfaces;
using InternshipPortal.Domain.Entities;
using InternshipPortal.Domain.Interfaces;

namespace InternshipPortal.Application.Services
{
    public class ProfileService : IProfileService
    {
        private readonly IUserRepository _userRepo;
        private readonly IRepository<StudentProfile> _studentRepo;
        private readonly IRepository<CompanyProfile> _companyRepo;
        private readonly IRepository<FacultyProfile> _facultyRepo;

        public ProfileService(
            IUserRepository userRepo,
            IRepository<StudentProfile> studentRepo,
            IRepository<CompanyProfile> companyRepo,
            IRepository<FacultyProfile> facultyRepo)
        {
            _userRepo = userRepo;
            _studentRepo = studentRepo;
            _companyRepo = companyRepo;
            _facultyRepo = facultyRepo;
        }

        public async Task<StudentProfileDto?> GetStudentProfileAsync(int userId)
        {
            var profiles = await _studentRepo.FindAsync(s => s.UserId == userId);
            var profile = profiles.FirstOrDefault();
            if (profile == null) return null;

            var user = await _userRepo.GetByIdAsync(userId);

            return new StudentProfileDto
            {
                Id = profile.Id,
                UserId = profile.UserId,
                FullName = user?.FullName ?? "",
                Email = user?.Email ?? "",
                University = profile.University,
                Department = profile.Department,
                StudentId = profile.StudentId,
                GPA = profile.GPA,
                GraduationYear = profile.GraduationYear,
                ResumeUrl = profile.ResumeUrl,
                Skills = profile.Skills,
                Phone = profile.Phone
            };
        }

        public async Task<StudentProfileDto> UpdateStudentProfileAsync(int userId, UpdateStudentProfileDto dto)
        {
            var profiles = await _studentRepo.FindAsync(s => s.UserId == userId);
            var profile = profiles.FirstOrDefault()
                ?? throw new KeyNotFoundException("Student profile not found.");

            profile.University = dto.University;
            profile.Department = dto.Department;
            profile.StudentId = dto.StudentId;
            profile.GPA = dto.GPA;
            profile.GraduationYear = dto.GraduationYear;
            profile.ResumeUrl = dto.ResumeUrl;
            profile.Skills = dto.Skills;
            profile.Phone = dto.Phone;
            profile.UpdatedAt = DateTime.UtcNow;

            await _studentRepo.UpdateAsync(profile);

            var user = await _userRepo.GetByIdAsync(userId);
            return new StudentProfileDto
            {
                Id = profile.Id,
                UserId = profile.UserId,
                FullName = user?.FullName ?? "",
                Email = user?.Email ?? "",
                University = profile.University,
                Department = profile.Department,
                StudentId = profile.StudentId,
                GPA = profile.GPA,
                GraduationYear = profile.GraduationYear,
                ResumeUrl = profile.ResumeUrl,
                Skills = profile.Skills,
                Phone = profile.Phone
            };
        }

        public async Task<CompanyProfileDto?> GetCompanyProfileAsync(int userId)
        {
            var profiles = await _companyRepo.FindAsync(c => c.UserId == userId);
            var profile = profiles.FirstOrDefault();
            if (profile == null) return null;

            return new CompanyProfileDto
            {
                Id = profile.Id,
                UserId = profile.UserId,
                CompanyName = profile.CompanyName,
                Industry = profile.Industry,
                Website = profile.Website,
                Description = profile.Description,
                Address = profile.Address,
                ContactPhone = profile.ContactPhone,
                LogoUrl = profile.LogoUrl
            };
        }

        public async Task<CompanyProfileDto> UpdateCompanyProfileAsync(int userId, UpdateCompanyProfileDto dto)
        {
            var profiles = await _companyRepo.FindAsync(c => c.UserId == userId);
            var profile = profiles.FirstOrDefault()
                ?? throw new KeyNotFoundException("Company profile not found.");

            profile.CompanyName = dto.CompanyName;
            profile.Industry = dto.Industry;
            profile.Website = dto.Website;
            profile.Description = dto.Description;
            profile.Address = dto.Address;
            profile.ContactPhone = dto.ContactPhone;
            profile.LogoUrl = dto.LogoUrl;
            profile.UpdatedAt = DateTime.UtcNow;

            await _companyRepo.UpdateAsync(profile);

            return new CompanyProfileDto
            {
                Id = profile.Id,
                UserId = profile.UserId,
                CompanyName = profile.CompanyName,
                Industry = profile.Industry,
                Website = profile.Website,
                Description = profile.Description,
                Address = profile.Address,
                ContactPhone = profile.ContactPhone,
                LogoUrl = profile.LogoUrl
            };
        }

        public async Task<FacultyProfileDto?> GetFacultyProfileAsync(int userId)
        {
            var profiles = await _facultyRepo.FindAsync(f => f.UserId == userId);
            var profile = profiles.FirstOrDefault();
            if (profile == null) return null;

            var user = await _userRepo.GetByIdAsync(userId);

            return new FacultyProfileDto
            {
                Id = profile.Id,
                UserId = profile.UserId,
                FullName = user?.FullName ?? "",
                Email = user?.Email ?? "",
                Department = profile.Department,
                Designation = profile.Designation,
                Specialization = profile.Specialization,
                Phone = profile.Phone
            };
        }

        public async Task<IEnumerable<UserDto>> GetAllUsersAsync()
        {
            var users = await _userRepo.GetAllAsync();
            return users.Select(u => new UserDto
            {
                Id = u.Id,
                FullName = u.FullName,
                Email = u.Email,
                Role = u.Role.ToString(),
                IsActive = u.IsActive,
                CreatedAt = u.CreatedAt
            });
        }

        public async Task<UserDto> ToggleUserActiveAsync(int userId)
        {
            var user = await _userRepo.GetByIdAsync(userId)
                ?? throw new KeyNotFoundException("User not found.");

            user.IsActive = !user.IsActive;
            user.UpdatedAt = DateTime.UtcNow;
            await _userRepo.UpdateAsync(user);

            return new UserDto
            {
                Id = user.Id,
                FullName = user.FullName,
                Email = user.Email,
                Role = user.Role.ToString(),
                IsActive = user.IsActive,
                CreatedAt = user.CreatedAt
            };
        }
    }
}
