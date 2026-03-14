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
    public class ApplicationsController : ControllerBase
    {
        private readonly IApplicationService _applicationService;
        private readonly IProfileService _profileService;

        public ApplicationsController(IApplicationService applicationService, IProfileService profileService)
        {
            _applicationService = applicationService;
            _profileService = profileService;
        }

        [HttpPost]
        [Authorize(Roles = "Student")]
        public async Task<ActionResult<ApplicationDto>> Apply([FromBody] CreateApplicationDto dto)
        {
            try
            {
                var userId = GetUserId();
                var profile = await _profileService.GetStudentProfileAsync(userId);
                if (profile == null) return BadRequest(new { message = "Student profile not found." });

                var result = await _applicationService.ApplyAsync(profile.Id, dto);
                return Ok(result);
            }
            catch (InvalidOperationException ex)
            {
                return BadRequest(new { message = ex.Message });
            }
            catch (KeyNotFoundException ex)
            {
                return NotFound(new { message = ex.Message });
            }
        }

        [HttpGet("my")]
        [Authorize(Roles = "Student")]
        public async Task<ActionResult<IEnumerable<ApplicationDto>>> GetMyApplications()
        {
            var userId = GetUserId();
            var profile = await _profileService.GetStudentProfileAsync(userId);
            if (profile == null) return BadRequest(new { message = "Student profile not found." });

            var result = await _applicationService.GetByStudentAsync(profile.Id);
            return Ok(result);
        }

        [HttpGet("internship/{internshipId}")]
        [Authorize(Roles = "Company,Faculty,Admin")]
        public async Task<ActionResult<IEnumerable<ApplicationDto>>> GetByInternship(int internshipId)
        {
            var result = await _applicationService.GetByInternshipAsync(internshipId);
            return Ok(result);
        }

        [HttpGet]
        [Authorize(Roles = "Faculty,Admin")]
        public async Task<ActionResult<IEnumerable<ApplicationDto>>> GetAll()
        {
            var result = await _applicationService.GetAllAsync();
            return Ok(result);
        }

        [HttpPatch("{id}/status")]
        [Authorize(Roles = "Company,Admin")]
        public async Task<ActionResult<ApplicationDto>> UpdateStatus(int id, [FromBody] UpdateApplicationStatusDto dto)
        {
            try
            {
                var result = await _applicationService.UpdateStatusAsync(id, dto);
                return Ok(result);
            }
            catch (KeyNotFoundException)
            {
                return NotFound();
            }
        }

        [HttpPatch("{id}/withdraw")]
        [Authorize(Roles = "Student")]
        public async Task<ActionResult> Withdraw(int id)
        {
            try
            {
                var userId = GetUserId();
                var profile = await _profileService.GetStudentProfileAsync(userId);
                if (profile == null) return BadRequest(new { message = "Student profile not found." });

                await _applicationService.WithdrawAsync(id, profile.Id);
                return NoContent();
            }
            catch (KeyNotFoundException)
            {
                return NotFound();
            }
            catch (UnauthorizedAccessException)
            {
                return Forbid();
            }
            catch (InvalidOperationException ex)
            {
                return BadRequest(new { message = ex.Message });
            }
        }

        private int GetUserId()
            => int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
    }
}
