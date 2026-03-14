using InternshipPortal.Application.DTOs;
using InternshipPortal.Application.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace InternshipPortal.WebAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize(Roles = "Faculty")]
    public class FacultyController : ControllerBase
    {
        private readonly IApplicationService _applicationService;
        private readonly IInternshipService _internshipService;
        private readonly IDashboardService _dashboardService;

        public FacultyController(
            IApplicationService applicationService,
            IInternshipService internshipService,
            IDashboardService dashboardService)
        {
            _applicationService = applicationService;
            _internshipService = internshipService;
            _dashboardService = dashboardService;
        }

        [HttpGet("applications")]
        public async Task<ActionResult<IEnumerable<ApplicationDto>>> GetAllApplications()
        {
            var result = await _applicationService.GetAllAsync();
            return Ok(result);
        }

        [HttpGet("internships")]
        public async Task<ActionResult<IEnumerable<InternshipDto>>> GetAllInternships()
        {
            var result = await _internshipService.GetAllAsync();
            return Ok(result);
        }

        [HttpGet("stats")]
        public async Task<ActionResult<DashboardStatsDto>> GetStats()
        {
            var result = await _dashboardService.GetStatsAsync();
            return Ok(result);
        }
    }
}
