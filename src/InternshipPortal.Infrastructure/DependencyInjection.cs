using InternshipPortal.Application.Interfaces;
using InternshipPortal.Application.Services;
using InternshipPortal.Domain.Entities;
using InternshipPortal.Domain.Interfaces;
using InternshipPortal.Infrastructure.Data;
using InternshipPortal.Infrastructure.Repositories;
using InternshipPortal.Infrastructure.Services;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace InternshipPortal.Infrastructure
{
    public static class DependencyInjection
    {
        public static IServiceCollection AddInfrastructure(
            this IServiceCollection services, IConfiguration configuration)
        {
            // EF Core
            services.AddDbContext<AppDbContext>(options =>
                options.UseNpgsql(
                    configuration.GetConnectionString("DefaultConnection"),
                    b => b.MigrationsAssembly(typeof(AppDbContext).Assembly.FullName)));

            // Repositories
            services.AddScoped(typeof(IRepository<>), typeof(Repository<>));
            services.AddScoped<IUserRepository, UserRepository>();
            services.AddScoped<IInternshipRepository, InternshipRepository>();
            services.AddScoped<IApplicationRepository, ApplicationRepository>();

            // Services
            services.AddScoped<ITokenService, TokenService>();
            services.AddScoped<IAuthService, AuthService>();
            services.AddScoped<IInternshipService, InternshipService>();
            services.AddScoped<IApplicationService, ApplicationService>();
            services.AddScoped<IProfileService, ProfileService>();
            services.AddScoped<IDashboardService, DashboardService>();

            return services;
        }
    }
}
