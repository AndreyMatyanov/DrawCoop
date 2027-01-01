using DrawCoop.Data;
using DrawCoop.Data.Models;
using DrawCoop.DTOs;
using DrawCoop.Exceptions;
using DrawCoop.Mapper;
using Microsoft.EntityFrameworkCore;

namespace DrawCoop.Services
{
    public class BoardActionRecorder: IBoardActionRecorder
    {
        private readonly AppDbContext context;
        private readonly BoardConnectionRegistry registry;

        public BoardActionRecorder(AppDbContext context, BoardConnectionRegistry registry)
        {
            this.context = context;
            this.registry = registry;
        }

        public async Task<BoardActionResponse> RecordAsync(ConnectionBinding binding, SendBoardActionRequest request)
        {
            var userName = registry.GetParticipantName(binding.BoardId, binding.UserId);
            var existing = await FindExistingAsync(request.Id);
            if (existing is not null)
            {
                return HandleDuplicateAction(existing, binding, userName);
            }

            var created = await CreateAndSaveAsync(binding, request);
            return BoardActionMapper.MapToResponse(BoardActionMapper.ToRow(created, userName));

        }

        private async Task<BoardAction> CreateAndSaveAsync(ConnectionBinding binding, SendBoardActionRequest request)
        {
            var nextNumber = await GetNextNumberAsync(binding.BoardId);
            var action = CreateEntity(binding, request, nextNumber);
            await SaveActionAsync(action);
            return action;
        }

        private async Task<int> GetNextNumberAsync(Guid boardId) 
        {
            var maxNumber = await context.Actions
                .Where(a => a.BoardId == boardId)
                .Select(a => (int?)a.Number)
                .MaxAsync() ?? 0;
            return maxNumber + 1;
        }

        private static BoardAction CreateEntity(
            ConnectionBinding binding,
            SendBoardActionRequest request,
            int number) => new()
            {
                Id = request.Id,
                BoardId = binding.BoardId,
                UserId = binding.UserId,
                Number = number,
                Type = request.Type,
                FigureType = request.FigureType,
                Changes = request.Changes.GetRawText(),
                CreatedAt = DateTime.UtcNow
            };

        private async Task SaveActionAsync(BoardAction action)
        {
            context.Actions.Add(action);
            await context.SaveChangesAsync();
        }

        private Task<BoardAction?> FindExistingAsync(Guid actionId)
        {
            return context.Actions.AsNoTracking().FirstOrDefaultAsync(a => a.Id == actionId);
        }

        private BoardActionResponse HandleDuplicateAction(
            BoardAction existing,
            ConnectionBinding binding,
            string userName)
        {
            ValidateOwnership(existing, binding);
            return BoardActionMapper.MapToResponse(BoardActionMapper.ToRow(existing, userName));
        }

        private static void ValidateOwnership(BoardAction existing, ConnectionBinding binding)
        {
            if (existing.BoardId != binding.BoardId || existing.UserId != binding.UserId)
            {
                throw new InvalidRequestException("Action Id is already in use.");
            }
        }
    }
}
