using DrawCoop.DTOs;

namespace DrawCoop.Services
{
    interface IBoardService
    {
        public Task<IEnumerable<BoardResponse>> GetBoardsAsync();
        public Task<BoardResponse?> GetBoardByIdAsync(Guid id);
        public Task<BoardResponse> CreateBoardAsync();
    }
}
