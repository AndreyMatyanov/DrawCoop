namespace DrawCoop.Data.Models
{
    public class BoardAction
    {
        public required Guid Id { get; set; }
        public required int Number { get; set; }
        public required Guid BoardId { get; set; }
        public required Guid UserId { get; set; }
        public required ActionType Type { get; set; }
        public FigureType? FigureType { get; set; }
        public string Changes { get; set; } = "[]";
        public int? UndoneActionNumber { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public Board Board { get; set; } = null!;
        public User User { get; set; } = null!;
    }
}
