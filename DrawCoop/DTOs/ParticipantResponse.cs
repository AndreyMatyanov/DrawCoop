namespace DrawCoop.DTOs
{
    public record ParticipantResponse
    {
        public required Guid UserId { get; init; }
        public required string UserName { get; init; }
        public required string Color { get; init; }
    }
}
