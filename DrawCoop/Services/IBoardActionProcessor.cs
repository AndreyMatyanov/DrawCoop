using DrawCoop.DTOs;

namespace DrawCoop.Services
{
    public interface IBoardActionProcessor
    {
        Task<BoardActionResponse> ProcessAsync(ConnectionBinding binding, SendBoardActionRequest request, CancellationToken cancellationToken = default);
    }
}
