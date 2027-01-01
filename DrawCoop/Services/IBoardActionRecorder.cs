using DrawCoop.DTOs;

namespace DrawCoop.Services
{
    public interface IBoardActionRecorder
    {
        Task<BoardActionResponse> RecordAsync(ConnectionBinding binding, SendBoardActionRequest request);
    }
}
