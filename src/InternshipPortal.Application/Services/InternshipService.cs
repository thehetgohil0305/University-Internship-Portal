// using InternshipPortal.Application.DTOs;
// using InternshipPortal.Application.Interfaces;
// using InternshipPortal.Domain.Entities;
// using InternshipPortal.Domain.Enums;
// using InternshipPortal.Domain.Interfaces;

// namespace InternshipPortal.Application.Services
// {
//     public class InternshipService : IInternshipService
//     {
//         private readonly IInternshipRepository _internshipRepo;
//         private readonly IRepository<CompanyProfile> _companyRepo;

//         public InternshipService(IInternshipRepository internshipRepo, IRepository<CompanyProfile> companyRepo)
//         {
//             _internshipRepo = internshipRepo;
//             _companyRepo = companyRepo;
//         }

//         public async Task<IEnumerable<InternshipDto>> GetAllAsync()
//         {
//             var internships = await _internshipRepo.GetAllAsync();
//             return internships.Select(MapToDto);
//         }

//         public async Task<IEnumerable<InternshipDto>> GetOpenAsync()
//         {
//             var internships = await _internshipRepo.GetOpenInternshipsAsync();
//             return internships.Select(MapToDto);
//         }

//         public async Task<InternshipDto?> GetByIdAsync(int id)
//         {
//             var internship = await _internshipRepo.GetWithApplicationsAsync(id);
//             return internship == null ? null : MapToDto(internship);
//         }

//         public async Task<IEnumerable<InternshipDto>> GetByCompanyAsync(int companyProfileId)
//         {
//             var internships = await _internshipRepo.GetByCompanyAsync(companyProfileId);
//             return internships.Select(MapToDto);
//         }

//         public async Task<InternshipDto> CreateAsync(int companyProfileId, CreateInternshipDto dto)
//         {
//             var internship = new Internship
//             {
//                 CompanyProfileId = companyProfileId,
//                 Title = dto.Title,
//                 Description = dto.Description,
//                 Location = dto.Location,
//                 Department = dto.Department,
//                 StartDate = dto.StartDate,
//                 EndDate = dto.EndDate,
//                 ApplicationDeadline = dto.ApplicationDeadline,
//                 MaxApplicants = dto.MaxApplicants,
//                 Stipend = dto.Stipend,
//                 RequiredSkills = dto.RequiredSkills,
//                 EligibilityCriteria = dto.EligibilityCriteria,
//                 Status = InternshipStatus.Open
//             };

//             await _internshipRepo.AddAsync(internship);
//             return MapToDto(internship);
//         }

//         public async Task<InternshipDto> UpdateAsync(int id, int companyProfileId, UpdateInternshipDto dto)
//         {
//             var internship = await _internshipRepo.GetByIdAsync(id)
//                 ?? throw new KeyNotFoundException("Internship not found.");

//             if (internship.CompanyProfileId != companyProfileId)
//                 throw new UnauthorizedAccessException("You can only update your own internships.");

//             internship.Title = dto.Title;
//             internship.Description = dto.Description;
//             internship.Location = dto.Location;
//             internship.Department = dto.Department;
//             internship.StartDate = dto.StartDate;
//             internship.EndDate = dto.EndDate;
//             internship.ApplicationDeadline = dto.ApplicationDeadline;
//             internship.MaxApplicants = dto.MaxApplicants;
//             internship.Stipend = dto.Stipend;
//             internship.RequiredSkills = dto.RequiredSkills;
//             internship.EligibilityCriteria = dto.EligibilityCriteria;
//             internship.UpdatedAt = DateTime.UtcNow;

//             await _internshipRepo.UpdateAsync(internship);
//             return MapToDto(internship);
//         }

//         public async Task DeleteAsync(int id, int companyProfileId)
//         {
//             var internship = await _internshipRepo.GetByIdAsync(id)
//                 ?? throw new KeyNotFoundException("Internship not found.");

//             if (internship.CompanyProfileId != companyProfileId)
//                 throw new UnauthorizedAccessException("You can only delete your own internships.");

//             await _internshipRepo.DeleteAsync(internship);
//         }

//         public async Task CloseAsync(int id, int companyProfileId)
//         {
//             var internship = await _internshipRepo.GetByIdAsync(id)
//                 ?? throw new KeyNotFoundException("Internship not found.");

//             if (internship.CompanyProfileId != companyProfileId)
//                 throw new UnauthorizedAccessException("You can only close your own internships.");

//             internship.Status = InternshipStatus.Closed;
//             internship.UpdatedAt = DateTime.UtcNow;
//             await _internshipRepo.UpdateAsync(internship);
//         }

//         private static InternshipDto MapToDto(Internship i) => new()
//         {
//             Id = i.Id,
//             Title = i.Title,
//             Description = i.Description,
//             CompanyName = i.CompanyProfile?.CompanyName ?? "N/A",
//             Location = i.Location,
//             Department = i.Department,
//             StartDate = i.StartDate,
//             EndDate = i.EndDate,
//             ApplicationDeadline = i.ApplicationDeadline,
//             MaxApplicants = i.MaxApplicants,
//             Stipend = i.Stipend,
//             RequiredSkills = i.RequiredSkills,
//             EligibilityCriteria = i.EligibilityCriteria,
//             Status = i.Status.ToString(),
//             ApplicationCount = i.Applications?.Count ?? 0,
//             CreatedAt = i.CreatedAt
//         };
//     }
// }

using InternshipPortal.Application.DTOs;
using InternshipPortal.Application.Interfaces;
using InternshipPortal.Domain.Entities;
using InternshipPortal.Domain.Enums;
using InternshipPortal.Domain.Interfaces;

namespace InternshipPortal.Application.Services
{
    public class InternshipService : IInternshipService
    {
        private readonly IInternshipRepository _internshipRepo;
        private readonly IRepository<CompanyProfile> _companyRepo;

        public InternshipService(IInternshipRepository internshipRepo, IRepository<CompanyProfile> companyRepo)
        {
            _internshipRepo = internshipRepo;
            _companyRepo = companyRepo;
        }

        public async Task<IEnumerable<InternshipDto>> GetAllAsync()
        {
            var internships = await _internshipRepo.GetAllAsync();
            return internships.Select(MapToDto);
        }

        public async Task<IEnumerable<InternshipDto>> GetOpenAsync()
        {
            var internships = await _internshipRepo.GetOpenInternshipsAsync();
            return internships.Select(MapToDto);
        }

        public async Task<InternshipDto?> GetByIdAsync(int id)
        {
            var internship = await _internshipRepo.GetWithApplicationsAsync(id);
            return internship == null ? null : MapToDto(internship);
        }

        public async Task<IEnumerable<InternshipDto>> GetByCompanyAsync(int companyProfileId)
        {
            var internships = await _internshipRepo.GetByCompanyAsync(companyProfileId);
            return internships.Select(MapToDto);
        }

        public async Task<InternshipDto> CreateAsync(int companyProfileId, CreateInternshipDto dto)
        {
            var internship = new Internship
            {
                CompanyProfileId = companyProfileId,
                Title = dto.Title,
                Description = dto.Description,
                Location = dto.Location,
                Department = dto.Department,
                // ✅ Fix: Convert all DateTime fields to UTC
                StartDate = DateTime.SpecifyKind(dto.StartDate, DateTimeKind.Utc),
                EndDate = DateTime.SpecifyKind(dto.EndDate, DateTimeKind.Utc),
                ApplicationDeadline = DateTime.SpecifyKind(dto.ApplicationDeadline, DateTimeKind.Utc),
                MaxApplicants = dto.MaxApplicants,
                Stipend = dto.Stipend,
                RequiredSkills = dto.RequiredSkills,
                EligibilityCriteria = dto.EligibilityCriteria,
                Status = InternshipStatus.Open,
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow
            };

            await _internshipRepo.AddAsync(internship);
            return MapToDto(internship);
        }

        public async Task<InternshipDto> UpdateAsync(int id, int companyProfileId, UpdateInternshipDto dto)
        {
            var internship = await _internshipRepo.GetByIdAsync(id)
                ?? throw new KeyNotFoundException("Internship not found.");

            if (internship.CompanyProfileId != companyProfileId)
                throw new UnauthorizedAccessException("You can only update your own internships.");

            internship.Title = dto.Title;
            internship.Description = dto.Description;
            internship.Location = dto.Location;
            internship.Department = dto.Department;
            // ✅ Fix: Convert all DateTime fields to UTC
            internship.StartDate = DateTime.SpecifyKind(dto.StartDate, DateTimeKind.Utc);
            internship.EndDate = DateTime.SpecifyKind(dto.EndDate, DateTimeKind.Utc);
            internship.ApplicationDeadline = DateTime.SpecifyKind(dto.ApplicationDeadline, DateTimeKind.Utc);
            internship.MaxApplicants = dto.MaxApplicants;
            internship.Stipend = dto.Stipend;
            internship.RequiredSkills = dto.RequiredSkills;
            internship.EligibilityCriteria = dto.EligibilityCriteria;
            internship.UpdatedAt = DateTime.UtcNow;

            await _internshipRepo.UpdateAsync(internship);
            return MapToDto(internship);
        }

        public async Task DeleteAsync(int id, int companyProfileId)
        {
            var internship = await _internshipRepo.GetByIdAsync(id)
                ?? throw new KeyNotFoundException("Internship not found.");

            if (internship.CompanyProfileId != companyProfileId)
                throw new UnauthorizedAccessException("You can only delete your own internships.");

            await _internshipRepo.DeleteAsync(internship);
        }

        public async Task CloseAsync(int id, int companyProfileId)
        {
            var internship = await _internshipRepo.GetByIdAsync(id)
                ?? throw new KeyNotFoundException("Internship not found.");

            if (internship.CompanyProfileId != companyProfileId)
                throw new UnauthorizedAccessException("You can only close your own internships.");

            internship.Status = InternshipStatus.Closed;
            internship.UpdatedAt = DateTime.UtcNow;
            await _internshipRepo.UpdateAsync(internship);
        }

        private static InternshipDto MapToDto(Internship i) => new()
        {
            Id = i.Id,
            Title = i.Title,
            Description = i.Description,
            CompanyName = i.CompanyProfile?.CompanyName ?? "N/A",
            Location = i.Location,
            Department = i.Department,
            StartDate = i.StartDate,
            EndDate = i.EndDate,
            ApplicationDeadline = i.ApplicationDeadline,
            MaxApplicants = i.MaxApplicants,
            Stipend = i.Stipend,
            RequiredSkills = i.RequiredSkills,
            EligibilityCriteria = i.EligibilityCriteria,
            Status = i.Status.ToString(),
            ApplicationCount = i.Applications?.Count ?? 0,
            CreatedAt = i.CreatedAt
        };
    }
}