using DrawCoop.DTOs;

namespace DrawCoop.Services
{
    public interface IBoardService
    {
        public Task<IEnumerable<BoardResponse>> GetBoardsAsync();
        public Task<BoardResponse> GetBoardByIdAsync(Guid id);
        public Task<BoardResponse> CreateBoardAsync(CreateBoardRequest request);
        public Task<bool> IsBoardExistAsync(Guid id);
    }
}
