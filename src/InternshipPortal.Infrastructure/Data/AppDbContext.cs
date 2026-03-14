using InternshipPortal.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace InternshipPortal.Infrastructure.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<User> Users => Set<User>();
        public DbSet<StudentProfile> StudentProfiles => Set<StudentProfile>();
        public DbSet<CompanyProfile> CompanyProfiles => Set<CompanyProfile>();
        public DbSet<FacultyProfile> FacultyProfiles => Set<FacultyProfile>();
        public DbSet<Internship> Internships => Set<Internship>();
        public DbSet<Domain.Entities.Application> Applications => Set<Domain.Entities.Application>();

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Configure DateTime fields globally for UTC handling with PostgreSQL
            // All DateTime fields are stored as "timestamp with time zone" (UTC) in PostgreSQL
            foreach (var entity in modelBuilder.Model.GetEntityTypes())
            {
                foreach (var property in entity.GetProperties())
                {
                    if (property.ClrType == typeof(DateTime) || property.ClrType == typeof(DateTime?))
                    {
                        // Ensure DateTime columns use timestamp with time zone (UTC)
                        property.SetColumnType("timestamp with time zone");
                    }
                }
            }

            // User
            modelBuilder.Entity<User>(e =>
            {
                e.HasIndex(u => u.Email).IsUnique();
                e.Property(u => u.FullName).HasMaxLength(200);
                e.Property(u => u.Email).HasMaxLength(200);
            });

            // StudentProfile - one-to-one with User
            modelBuilder.Entity<StudentProfile>(e =>
            {
                e.HasOne(s => s.User)
                 .WithOne(u => u.StudentProfile)
                 .HasForeignKey<StudentProfile>(s => s.UserId)
                 .OnDelete(DeleteBehavior.Cascade);

                e.Property(s => s.StudentId).HasMaxLength(50);
                e.Property(s => s.University).HasMaxLength(200);
                e.Property(s => s.Department).HasMaxLength(100);
            });

            // CompanyProfile - one-to-one with User
            modelBuilder.Entity<CompanyProfile>(e =>
            {
                e.HasOne(c => c.User)
                 .WithOne(u => u.CompanyProfile)
                 .HasForeignKey<CompanyProfile>(c => c.UserId)
                 .OnDelete(DeleteBehavior.Cascade);

                e.Property(c => c.CompanyName).HasMaxLength(300);
                e.Property(c => c.Industry).HasMaxLength(100);
            });

            // FacultyProfile - one-to-one with User
            modelBuilder.Entity<FacultyProfile>(e =>
            {
                e.HasOne(f => f.User)
                 .WithOne(u => u.FacultyProfile)
                 .HasForeignKey<FacultyProfile>(f => f.UserId)
                 .OnDelete(DeleteBehavior.Cascade);

                e.Property(f => f.Department).HasMaxLength(100);
                e.Property(f => f.Designation).HasMaxLength(100);
            });

            // Internship
            modelBuilder.Entity<Internship>(e =>
            {
                e.HasOne(i => i.CompanyProfile)
                 .WithMany(c => c.Internships)
                 .HasForeignKey(i => i.CompanyProfileId)
                 .OnDelete(DeleteBehavior.Cascade);

                e.Property(i => i.Title).HasMaxLength(300);
                e.Property(i => i.Location).HasMaxLength(200);
                e.Property(i => i.Department).HasMaxLength(100);
            });

            // Application
            modelBuilder.Entity<Domain.Entities.Application>(e =>
            {
                e.HasOne(a => a.StudentProfile)
                 .WithMany(s => s.Applications)
                 .HasForeignKey(a => a.StudentProfileId)
                 .OnDelete(DeleteBehavior.Restrict);

                e.HasOne(a => a.Internship)
                 .WithMany(i => i.Applications)
                 .HasForeignKey(a => a.InternshipId)
                 .OnDelete(DeleteBehavior.Cascade);

                e.HasIndex(a => new { a.StudentProfileId, a.InternshipId }).IsUnique();
            });

            // Seed admin user
            modelBuilder.Entity<User>().HasData(new User
            {
                Id = 1,
                FullName = "System Admin",
                Email = "admin@internshipportal.com",
                PasswordHash = BCrypt.Net.BCrypt.HashPassword("Admin@123"),
                Role = Domain.Enums.UserRole.Admin,
                IsActive = true,
                CreatedAt = new DateTime(2025, 1, 1, 0, 0, 0, DateTimeKind.Utc)
            });
        }
    }
}
