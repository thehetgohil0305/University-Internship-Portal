using InternshipPortal.Application.DTOs;
using InternshipPortal.Application.Interfaces;
using InternshipPortal.Domain.Entities;
using InternshipPortal.Domain.Interfaces;

namespace InternshipPortal.Application.Services
{
    public class AuthService : IAuthService
    {
        private readonly IUserRepository _userRepo;
        private readonly ITokenService _tokenService;
        private readonly IRepository<StudentProfile> _studentRepo;
        private readonly IRepository<CompanyProfile> _companyRepo;
        private readonly IRepository<FacultyProfile> _facultyRepo;

        public AuthService(
            IUserRepository userRepo,
            ITokenService tokenService,
            IRepository<StudentProfile> studentRepo,
            IRepository<CompanyProfile> companyRepo,
            IRepository<FacultyProfile> facultyRepo)
        {
            _userRepo = userRepo;
            _tokenService = tokenService;
            _studentRepo = studentRepo;
            _companyRepo = companyRepo;
            _facultyRepo = facultyRepo;
        }

        public async Task<AuthResponseDto> RegisterAsync(RegisterDto dto)
        {
            if (await _userRepo.EmailExistsAsync(dto.Email))
                throw new InvalidOperationException("Email already registered.");

            var user = new User
            {
                FullName = dto.FullName,
                Email = dto.Email.ToLower(),
                PasswordHash = BCrypt.Net.BCrypt.HashPassword(dto.Password),
                Role = dto.Role
            };

            await _userRepo.AddAsync(user);

            // Create role-specific profile
            switch (dto.Role)
            {
                case Domain.Enums.UserRole.Student:
                    await _studentRepo.AddAsync(new StudentProfile { UserId = user.Id });
                    break;
                case Domain.Enums.UserRole.Company:
                    await _companyRepo.AddAsync(new CompanyProfile { UserId = user.Id });
                    break;
                case Domain.Enums.UserRole.Faculty:
                    await _facultyRepo.AddAsync(new FacultyProfile { UserId = user.Id });
                    break;
            }

            var token = _tokenService.GenerateToken(user.Id, user.Email, user.Role.ToString());

            return new AuthResponseDto
            {
                Token = token,
                FullName = user.FullName,
                Email = user.Email,
                Role = user.Role.ToString(),
                UserId = user.Id
            };
        }

        public async Task<AuthResponseDto> LoginAsync(LoginDto dto)
        {
            var user = await _userRepo.GetByEmailAsync(dto.Email.ToLower())
                ?? throw new UnauthorizedAccessException("Invalid credentials.");

            if (!BCrypt.Net.BCrypt.Verify(dto.Password, user.PasswordHash))
                throw new UnauthorizedAccessException("Invalid credentials.");

            if (!user.IsActive)
                throw new UnauthorizedAccessException("Account is deactivated.");

            var token = _tokenService.GenerateToken(user.Id, user.Email, user.Role.ToString());

            return new AuthResponseDto
            {
                Token = token,
                FullName = user.FullName,
                Email = user.Email,
                Role = user.Role.ToString(),
                UserId = user.Id
            };
        }
    }
}
