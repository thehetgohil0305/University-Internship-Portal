using InternshipPortal.Application.DTOs;
using InternshipPortal.Application.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace InternshipPortal.WebAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize(Roles = "Admin")]
    public class AdminController : ControllerBase
    {
        private readonly IDashboardService _dashboardService;
        private readonly IProfileService _profileService;

        public AdminController(IDashboardService dashboardService, IProfileService profileService)
        {
            _dashboardService = dashboardService;
            _profileService = profileService;
        }

        [HttpGet("stats")]
        [Authorize(Roles = "Admin,Faculty")]
        public async Task<ActionResult<DashboardStatsDto>> GetStats()
        {
            var result = await _dashboardService.GetStatsAsync();
            return Ok(result);
        }

        [HttpGet("report")]
        public async Task<ActionResult<ReportDto>> GenerateReport()
        {
            var result = await _dashboardService.GenerateReportAsync();
            return Ok(result);
        }

        [HttpGet("users")]
        public async Task<ActionResult<IEnumerable<UserDto>>> GetAllUsers()
        {
            var result = await _profileService.GetAllUsersAsync();
            return Ok(result);
        }

        [HttpPatch("users/{id}/toggle")]
        public async Task<ActionResult<UserDto>> ToggleUser(int id)
        {
            try
            {
                var result = await _profileService.ToggleUserActiveAsync(id);
                return Ok(result);
            }
            catch (KeyNotFoundException)
            {
                return NotFound();
            }
        }
    }
}
