using DrawCoop.DTOs.Validation;
using System.ComponentModel.DataAnnotations;

namespace DrawCoop.DTOs
{
    public record CreateBoardRequest
    {
        [Required]
        [MaxLength(100)]
        public required string Name { get; init; }

        [RequiredGuid]
        public required Guid UserId { get; init; }
    }
}
