namespace InternshipPortal.Domain.Entities
{
    /// <summary>
    /// Base entity with audit fields. All DateTime fields are in UTC.
    /// </summary>
    public abstract class BaseEntity
    {
        public int Id { get; set; }
        /// <summary>Creation timestamp in UTC. Auto-set when entity is created.</summary>
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        /// <summary>Last update timestamp in UTC. Set to UtcNow on every update.</summary>
        public DateTime? UpdatedAt { get; set; }
    }
}
