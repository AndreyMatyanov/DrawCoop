using System.Text.Json;

namespace DrawCoop.DTOs
{
    public record SnapshotResponse
    {
        public required int LastActionNumber { get; init; }
        public required JsonElement Figures { get; init; }
    }
}
