using DrawCoop.DTOs;

namespace DrawCoop.Services
{
    public interface IBoardStateService
    {
        public Task<BoardStateResponse> GetBoardStateAsync(Guid boardId, Guid userId);
    }
}
