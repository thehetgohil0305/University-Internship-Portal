using InternshipPortal.Application.DTOs;
using InternshipPortal.Application.Interfaces;
using InternshipPortal.Domain.Entities;
using InternshipPortal.Domain.Enums;
using InternshipPortal.Domain.Interfaces;

namespace InternshipPortal.Application.Services
{
    public class ApplicationService : IApplicationService
    {
        private readonly IApplicationRepository _appRepo;
        private readonly IInternshipRepository _internshipRepo;

        public ApplicationService(IApplicationRepository appRepo, IInternshipRepository internshipRepo)
        {
            _appRepo = appRepo;
            _internshipRepo = internshipRepo;
        }

        public async Task<ApplicationDto> ApplyAsync(int studentProfileId, CreateApplicationDto dto)
        {
            var internship = await _internshipRepo.GetByIdAsync(dto.InternshipId)
                ?? throw new KeyNotFoundException("Internship not found.");

            if (internship.Status != InternshipStatus.Open)
                throw new InvalidOperationException("Internship is not open for applications.");

            if (internship.ApplicationDeadline < DateTime.UtcNow)
                throw new InvalidOperationException("Application deadline has passed.");

            if (await _appRepo.HasAppliedAsync(studentProfileId, dto.InternshipId))
                throw new InvalidOperationException("You have already applied to this internship.");

            var application = new Domain.Entities.Application
            {
                StudentProfileId = studentProfileId,
                InternshipId = dto.InternshipId,
                CoverLetter = dto.CoverLetter,
                Status = ApplicationStatus.Pending
            };

            await _appRepo.AddAsync(application);
            return MapToDto(application);
        }

        public async Task<IEnumerable<ApplicationDto>> GetByStudentAsync(int studentProfileId)
        {
            var apps = await _appRepo.GetByStudentAsync(studentProfileId);
            return apps.Select(MapToDto);
        }

        public async Task<IEnumerable<ApplicationDto>> GetByInternshipAsync(int internshipId)
        {
            var apps = await _appRepo.GetByInternshipAsync(internshipId);
            return apps.Select(MapToDto);
        }

        public async Task<IEnumerable<ApplicationDto>> GetAllAsync()
        {
            var apps = await _appRepo.GetAllAsync();
            return apps.Select(MapToDto);
        }

        public async Task<ApplicationDto> UpdateStatusAsync(int applicationId, UpdateApplicationStatusDto dto)
        {
            var app = await _appRepo.GetWithDetailsAsync(applicationId)
                ?? throw new KeyNotFoundException("Application not found.");

            app.Status = dto.Status;
            app.ReviewNotes = dto.ReviewNotes;
            app.ReviewedAt = DateTime.UtcNow;
            app.UpdatedAt = DateTime.UtcNow;

            await _appRepo.UpdateAsync(app);
            return MapToDto(app);
        }

        public async Task WithdrawAsync(int applicationId, int studentProfileId)
        {
            var app = await _appRepo.GetByIdAsync(applicationId)
                ?? throw new KeyNotFoundException("Application not found.");

            if (app.StudentProfileId != studentProfileId)
                throw new UnauthorizedAccessException("You can only withdraw your own applications.");

            if (app.Status != ApplicationStatus.Pending)
                throw new InvalidOperationException("Can only withdraw pending applications.");

            app.Status = ApplicationStatus.Withdrawn;
            app.UpdatedAt = DateTime.UtcNow;
            await _appRepo.UpdateAsync(app);
        }

        private static ApplicationDto MapToDto(Domain.Entities.Application a) => new()
        {
            Id = a.Id,
            StudentProfileId = a.StudentProfileId,
            StudentName = a.StudentProfile?.User?.FullName ?? "N/A",
            StudentEmail = a.StudentProfile?.User?.Email ?? "N/A",
            InternshipId = a.InternshipId,
            InternshipTitle = a.Internship?.Title ?? "N/A",
            CompanyName = a.Internship?.CompanyProfile?.CompanyName ?? "N/A",
            CoverLetter = a.CoverLetter,
            Status = a.Status.ToString(),
            ReviewNotes = a.ReviewNotes,
            ReviewedAt = a.ReviewedAt,
            CreatedAt = a.CreatedAt
        };
    }
}
