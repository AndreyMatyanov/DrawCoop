namespace DrawCoop.Data.Models
{
    public class Snapshot
    {
        public int Id { get; set; }
        public required Guid BoardId { get; set; }
        public int LastActionNumber { get; set; }
        public string Figures { get; set; } = "[]";
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public Board Board { get; set; } = null!;
    }
}
