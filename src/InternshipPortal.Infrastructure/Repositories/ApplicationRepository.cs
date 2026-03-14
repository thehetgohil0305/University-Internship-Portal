using InternshipPortal.Domain.Interfaces;
using InternshipPortal.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace InternshipPortal.Infrastructure.Repositories
{
    public class ApplicationRepository : Repository<Domain.Entities.Application>, IApplicationRepository
    {
        public ApplicationRepository(AppDbContext context) : base(context) { }

        public async Task<IEnumerable<Domain.Entities.Application>> GetByStudentAsync(int studentProfileId)
            => await _dbSet
                .Include(a => a.Internship).ThenInclude(i => i.CompanyProfile)
                .Include(a => a.StudentProfile).ThenInclude(s => s.User)
                .Where(a => a.StudentProfileId == studentProfileId)
                .OrderByDescending(a => a.CreatedAt)
                .ToListAsync();

        public async Task<IEnumerable<Domain.Entities.Application>> GetByInternshipAsync(int internshipId)
            => await _dbSet
                .Include(a => a.StudentProfile).ThenInclude(s => s.User)
                .Include(a => a.Internship).ThenInclude(i => i.CompanyProfile)
                .Where(a => a.InternshipId == internshipId)
                .OrderByDescending(a => a.CreatedAt)
                .ToListAsync();

        public async Task<Domain.Entities.Application?> GetWithDetailsAsync(int id)
            => await _dbSet
                .Include(a => a.StudentProfile).ThenInclude(s => s.User)
                .Include(a => a.Internship).ThenInclude(i => i.CompanyProfile)
                .FirstOrDefaultAsync(a => a.Id == id);

        public async Task<bool> HasAppliedAsync(int studentProfileId, int internshipId)
            => await _dbSet.AnyAsync(a =>
                a.StudentProfileId == studentProfileId && a.InternshipId == internshipId);
    }
}
