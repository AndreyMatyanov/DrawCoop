using DrawCoop.DTOs.Validation;
using System.ComponentModel.DataAnnotations;

namespace DrawCoop.DTOs
{
    public record UserInfoRequest
    {
        [RequiredGuid]
        public required Guid Id { get; init; }
        [Required]
        [MaxLength(100)]
        public required string Name { get; init; }
    }
}
