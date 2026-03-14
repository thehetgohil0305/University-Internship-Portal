using InternshipPortal.Domain.Entities;
using InternshipPortal.Domain.Enums;
using InternshipPortal.Domain.Interfaces;
using InternshipPortal.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace InternshipPortal.Infrastructure.Repositories
{
    public class InternshipRepository : Repository<Internship>, IInternshipRepository
    {
        public InternshipRepository(AppDbContext context) : base(context) { }

        public async Task<IEnumerable<Internship>> GetByCompanyAsync(int companyProfileId)
            => await _dbSet
                .Include(i => i.CompanyProfile)
                .Include(i => i.Applications)
                .Where(i => i.CompanyProfileId == companyProfileId)
                .OrderByDescending(i => i.CreatedAt)
                .ToListAsync();

        public async Task<IEnumerable<Internship>> GetOpenInternshipsAsync()
            => await _dbSet
                .Include(i => i.CompanyProfile)
                .Include(i => i.Applications)
                .Where(i => i.Status == InternshipStatus.Open && i.ApplicationDeadline >= DateTime.UtcNow)
                .OrderByDescending(i => i.CreatedAt)
                .ToListAsync();

        public async Task<Internship?> GetWithApplicationsAsync(int id)
            => await _dbSet
                .Include(i => i.CompanyProfile)
                .Include(i => i.Applications)
                    .ThenInclude(a => a.StudentProfile)
                        .ThenInclude(s => s.User)
                .FirstOrDefaultAsync(i => i.Id == id);
    }
}
