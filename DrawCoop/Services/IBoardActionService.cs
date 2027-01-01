using DrawCoop.DTOs;

namespace DrawCoop.Services
{
    public interface IBoardActionService
    {
        Task<List<BoardActionResponse>> GetActionsAfterAsync(Guid boardId, int afterActionNumber);
    }
}
