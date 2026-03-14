using InternshipPortal.Domain.Entities;
using InternshipPortal.Domain.Interfaces;
using InternshipPortal.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace InternshipPortal.Infrastructure.Repositories
{
    public class UserRepository : Repository<User>, IUserRepository
    {
        public UserRepository(AppDbContext context) : base(context) { }

        public async Task<User?> GetByEmailAsync(string email)
            => await _dbSet.FirstOrDefaultAsync(u => u.Email == email.ToLower());

        public async Task<bool> EmailExistsAsync(string email)
            => await _dbSet.AnyAsync(u => u.Email == email.ToLower());
    }
}
