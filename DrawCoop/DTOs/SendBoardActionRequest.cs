using DrawCoop.Data.Models;
using System.Text.Json;

namespace DrawCoop.DTOs
{
    public record SendBoardActionRequest
    {
        public required Guid Id { get; init; }
        public required ActionType Type { get; init; }
        public FigureType? FigureType { get; init; }
        public required JsonElement Changes { get; init; }
    }
}
