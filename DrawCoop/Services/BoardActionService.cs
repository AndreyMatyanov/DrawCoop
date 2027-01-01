using DrawCoop.Data;
using DrawCoop.Data.Models;
using DrawCoop.DTOs;
using Microsoft.EntityFrameworkCore;
using System.Text.Json;

namespace DrawCoop.Services
{
    public class BoardActionService : IBoardActionService
    {
        private readonly AppDbContext context;
        public BoardActionService(AppDbContext context)
        {
            this.context = context;
        }

        public async Task<List<BoardActionResponse>> GetActionsAfterAsync(Guid boardId, int afterActionNumber)
        {
            var rows = await FetchActionRowsAsync(boardId, afterActionNumber);
            return rows.Select(MapToResponse).ToList();
        }

        private Task<List<ActionRow>> FetchActionRowsAsync(Guid boardId, int afterActionNumber) =>
            context.Actions
                .Where(a => a.BoardId == boardId && a.Number > afterActionNumber)
                .OrderBy(a => a.Number)
                .Select(a => new ActionRow(
                    a.Number,
                    a.Id,
                    a.Type,
                    a.FigureType,
                    a.Changes,
                    a.UndoneActionNumber,
                    a.UserId,
                    a.User.Name))
                .ToListAsync();

        private static BoardActionResponse MapToResponse(ActionRow row) =>
            new()
            {
                Number = row.Number,
                Id = row.Id,
                Type = row.Type,
                FigureType = row.FigureType,
                Changes = JsonSerializer.Deserialize<JsonElement>(row.Changes),
                UndoneActionNumber = row.UndoneActionNumber,
                UserId = row.UserId,
                UserName = row.UserName
            };

        private sealed record ActionRow(
            int Number,
            Guid Id,
            ActionType Type,
            FigureType? FigureType,
            string Changes,
            int? UndoneActionNumber,
            Guid UserId,
            string UserName);
    }
}
