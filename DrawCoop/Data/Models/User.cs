using System.ComponentModel.DataAnnotations;

namespace DrawCoop.Data.Models
{
    public class User
    {
        public required Guid Id { get; set; }
        [MaxLength(100)]
        public string Name { get; set; } = "Anon";
    }
}
