namespace DrawCoop.DTOs
{
    public record BoardStateResponse
    {
        public required SnapshotResponse Snapshot { get; init; }
        public required List<BoardActionResponse> Tail { get; init; }
        public required string? UndoMessage { get; init; }
        public required string? RedoMessage { get; init; }
        public required List<ParticipantResponse> Participants { get; init; }
    }
}
