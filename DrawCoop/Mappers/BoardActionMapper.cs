using DrawCoop.Data.Models;
using DrawCoop.DTOs;
using System.Text.Json;

namespace DrawCoop.Mapper
{
    public static class BoardActionMapper
    {
        public static BoardActionResponse MapToResponse(ActionRow row)
        {
            using var document = JsonDocument.Parse(row.Changes);
            return new BoardActionResponse
            {
                Number = row.Number,
                Id = row.Id,
                Type = row.Type,
                FigureType = row.FigureType,
                Changes = document.RootElement.Clone(),
                UndoneActionNumber = row.UndoneActionNumber,
                UserId = row.UserId,
                UserName = row.UserName
            };
        }

        public static ActionRow ToRow(BoardAction action, string userName) => new(
            action.Number,
            action.Id,
            action.Type,
            action.FigureType,
            action.Changes,
            action.UndoneActionNumber,
            action.UserId,
            userName
            );
    }
}
