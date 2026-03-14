using InternshipPortal.Application.DTOs;

namespace InternshipPortal.Application.Interfaces
{
    public interface IDashboardService
    {
        Task<DashboardStatsDto> GetStatsAsync();
        Task<ReportDto> GenerateReportAsync();
    }
}
