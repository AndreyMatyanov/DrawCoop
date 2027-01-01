using DrawCoop.Data;
using DrawCoop.Data.Models;
using DrawCoop.DTOs;
using DrawCoop.Exceptions;
using Microsoft.EntityFrameworkCore;
using System.Linq.Expressions;

namespace DrawCoop.Services
{
    public class BoardService : IBoardService
    {
        private readonly AppDbContext context;
        private readonly IUserService userService;

        private static readonly Expression<Func<Board, BoardResponse>> ToBoardResponse =
            b => new BoardResponse
            {
                Id = b.Id,
                Name = b.Name,
                CreatedAt = b.CreatedAt,
                AuthorName = b.User.Name
            };

        public BoardService(AppDbContext context, IUserService userService)
        {
            this.context = context;
            this.userService = userService;
        }

        public async Task<BoardResponse> CreateBoardAsync(CreateBoardRequest request)
        {
            if (!await userService.IsUserExistAsync(request.UserId))
                throw new NotFoundException("User", request.UserId);

            var board = CreateBoard(request);
            await context.SaveChangesAsync();

            return await GetBoardByIdAsync(board.Id);
        }

        public async Task<BoardResponse> GetBoardByIdAsync(Guid id)
        {
            var board = await context.Boards
                .Where(b => b.Id == id)
                .Select(ToBoardResponse)
                .FirstOrDefaultAsync();

            if (board == null)
                throw new NotFoundException("Board", id);

            return board;
        }

        public async Task<IEnumerable<BoardResponse>> GetBoardsAsync()
        {
            return await context.Boards
                .OrderByDescending(b => b.CreatedAt)
                .Select(ToBoardResponse)
                .ToListAsync();
        }

        public Board CreateBoard(CreateBoardRequest request)
        {
            var board = new Board { UserId = request.UserId, Name = request.Name };
            context.Boards.Add(board);
            return board;
        }

        public async Task<bool> IsBoardExistAsync(Guid id)
        {
            var exist = await context.Boards.AnyAsync(b => b.Id == id);
            return exist;
        }
    }
}
