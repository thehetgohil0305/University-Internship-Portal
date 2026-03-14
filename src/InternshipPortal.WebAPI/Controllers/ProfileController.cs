using InternshipPortal.Application.DTOs;
using InternshipPortal.Application.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace InternshipPortal.WebAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class ProfileController : ControllerBase
    {
        private readonly IProfileService _profileService;

        public ProfileController(IProfileService profileService)
        {
            _profileService = profileService;
        }

        [HttpGet("student")]
        [Authorize(Roles = "Student")]
        public async Task<ActionResult<StudentProfileDto>> GetStudentProfile()
        {
            var userId = GetUserId();
            var profile = await _profileService.GetStudentProfileAsync(userId);
            return profile == null ? NotFound() : Ok(profile);
        }

        [HttpPut("student")]
        [Authorize(Roles = "Student")]
        public async Task<ActionResult<StudentProfileDto>> UpdateStudentProfile([FromBody] UpdateStudentProfileDto dto)
        {
            try
            {
                var userId = GetUserId();
                var result = await _profileService.UpdateStudentProfileAsync(userId, dto);
                return Ok(result);
            }
            catch (KeyNotFoundException ex)
            {
                return NotFound(new { message = ex.Message });
            }
        }

        [HttpGet("company")]
        [Authorize(Roles = "Company")]
        public async Task<ActionResult<CompanyProfileDto>> GetCompanyProfile()
        {
            var userId = GetUserId();
            var profile = await _profileService.GetCompanyProfileAsync(userId);
            return profile == null ? NotFound() : Ok(profile);
        }

        [HttpPut("company")]
        [Authorize(Roles = "Company")]
        public async Task<ActionResult<CompanyProfileDto>> UpdateCompanyProfile([FromBody] UpdateCompanyProfileDto dto)
        {
            try
            {
                var userId = GetUserId();
                var result = await _profileService.UpdateCompanyProfileAsync(userId, dto);
                return Ok(result);
            }
            catch (KeyNotFoundException ex)
            {
                return NotFound(new { message = ex.Message });
            }
        }

        [HttpGet("faculty")]
        [Authorize(Roles = "Faculty")]
        public async Task<ActionResult<FacultyProfileDto>> GetFacultyProfile()
        {
            var userId = GetUserId();
            var profile = await _profileService.GetFacultyProfileAsync(userId);
            return profile == null ? NotFound() : Ok(profile);
        }

        private int GetUserId()
            => int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
    }
}
