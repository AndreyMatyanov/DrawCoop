using DrawCoop.DTOs.Validation;

namespace DrawCoop.DTOs
{
    public record BoardResponse
    {
        public required Guid Id { get; init; }
        public required string Name { get; init; }
        public required DateTime CreatedAt { get; init; }
        public required string AuthorName { get; init; }
    }
}
