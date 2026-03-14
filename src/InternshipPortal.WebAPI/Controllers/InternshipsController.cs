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
    public class InternshipsController : ControllerBase
    {
        private readonly IInternshipService _internshipService;
        private readonly IProfileService _profileService;

        public InternshipsController(IInternshipService internshipService, IProfileService profileService)
        {
            _internshipService = internshipService;
            _profileService = profileService;
        }

        [HttpGet]
        [AllowAnonymous]
        public async Task<ActionResult<IEnumerable<InternshipDto>>> GetAll()
        {
            var result = await _internshipService.GetAllAsync();
            return Ok(result);
        }

        [HttpGet("open")]
        [AllowAnonymous]
        public async Task<ActionResult<IEnumerable<InternshipDto>>> GetOpen()
        {
            var result = await _internshipService.GetOpenAsync();
            return Ok(result);
        }

        [HttpGet("{id}")]
        [AllowAnonymous]
        public async Task<ActionResult<InternshipDto>> GetById(int id)
        {
            var result = await _internshipService.GetByIdAsync(id);
            return result == null ? NotFound() : Ok(result);
        }

        [HttpGet("company")]
        [Authorize(Roles = "Company")]
        public async Task<ActionResult<IEnumerable<InternshipDto>>> GetMyInternships()
        {
            var userId = GetUserId();
            var profile = await _profileService.GetCompanyProfileAsync(userId);
            if (profile == null) return BadRequest(new { message = "Company profile not found." });

            var result = await _internshipService.GetByCompanyAsync(profile.Id);
            return Ok(result);
        }

        [HttpPost]
        [Authorize(Roles = "Company")]
        public async Task<ActionResult<InternshipDto>> Create([FromBody] CreateInternshipDto dto)
        {
            var userId = GetUserId();
            var profile = await _profileService.GetCompanyProfileAsync(userId);
            if (profile == null) return BadRequest(new { message = "Company profile not found." });

            var result = await _internshipService.CreateAsync(profile.Id, dto);
            return CreatedAtAction(nameof(GetById), new { id = result.Id }, result);
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "Company")]
        public async Task<ActionResult<InternshipDto>> Update(int id, [FromBody] UpdateInternshipDto dto)
        {
            try
            {
                var userId = GetUserId();
                var profile = await _profileService.GetCompanyProfileAsync(userId);
                if (profile == null) return BadRequest(new { message = "Company profile not found." });

                var result = await _internshipService.UpdateAsync(id, profile.Id, dto);
                return Ok(result);
            }
            catch (KeyNotFoundException)
            {
                return NotFound();
            }
            catch (UnauthorizedAccessException)
            {
                return Forbid();
            }
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "Company")]
        public async Task<ActionResult> Delete(int id)
        {
            try
            {
                var userId = GetUserId();
                var profile = await _profileService.GetCompanyProfileAsync(userId);
                if (profile == null) return BadRequest(new { message = "Company profile not found." });

                await _internshipService.DeleteAsync(id, profile.Id);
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
        }

        [HttpPatch("{id}/close")]
        [Authorize(Roles = "Company")]
        public async Task<ActionResult> Close(int id)
        {
            try
            {
                var userId = GetUserId();
                var profile = await _profileService.GetCompanyProfileAsync(userId);
                if (profile == null) return BadRequest(new { message = "Company profile not found." });

                await _internshipService.CloseAsync(id, profile.Id);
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
        }

        private int GetUserId()
            => int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
    }
}
