using DrawCoop.Data.Models;
using System.Text.Json;

namespace DrawCoop.DTOs
{
    public record BoardActionResponse
    {
        public required int Number { get; init; }
        public required Guid Id { get; init; }
        public required ActionType Type { get; init; }
        public FigureType? FigureType { get; init; }
        public required JsonElement Changes { get; init; }
        public int? UndoneActionNumber { get; init; }
        public required Guid UserId { get; init; }
        public required string UserName { get; init; }
    }
}
