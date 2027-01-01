using DrawCoop.Data;
using DrawCoop.DTOs;
using DrawCoop.Mapper;
using Microsoft.EntityFrameworkCore;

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
            var rows = await context.Actions
                .AsNoTracking()
                .Where(a => a.BoardId == boardId && a.Number > afterActionNumber)
                .Join(
                    context.Users,
                    action => action.UserId,
                    user => user.Id,
                    (action, user) => new ActionRow(
                        action.Number,
                        action.Id,
                        action.Type,
                        action.FigureType,
                        action.Changes,
                        action.UndoneActionNumber,
                        action.UserId,
                        user.Name))
                .OrderBy(a => a.Number)
                .ToListAsync();

            return rows.Select(BoardActionMapper.MapToResponse).ToList();
        }
    }
}
