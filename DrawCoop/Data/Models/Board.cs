using System.ComponentModel.DataAnnotations;

namespace DrawCoop.Data.Models
{
    public class Board
    {
        public Guid Id { get; set; } = Guid.NewGuid();
        [MaxLength(100)]
        public string Name { get; set; } = "Board";
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public required Guid UserId { get; set; }
        public User User { get; set; } = null!;
    }
}
