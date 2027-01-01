using DrawCoop.Data.Models;
using DrawCoop.DTOs;
using DrawCoop.Exceptions;

namespace DrawCoop.Services
{
    public class BoardStateService : IBoardStateService
    {
        private readonly BoardConnectionRegistry registry;
        private readonly IBoardService boardService;
        private readonly ISnapshotService snapshotService;
        private readonly IBoardActionService boardActionService;

        public BoardStateService(
            BoardConnectionRegistry registry,
            IBoardService boardService,
            ISnapshotService snapshotService,
            IBoardActionService boardActionService)
        {
            this.registry = registry;
            this.boardService = boardService;
            this.snapshotService = snapshotService;
            this.boardActionService = boardActionService;
        }

        public async Task<BoardStateResponse> GetBoardStateAsync(Guid boardId, Guid userId)
        {
            await EnsureBoardExistsAsync(boardId);

            var snapshot = await snapshotService.GetLatestSnapshotByBoardIdAsync(boardId);
            var tailActions = await boardActionService.GetActionsAfterAsync(boardId, snapshot.LastActionNumber);
            var participants = registry.GetParticipants(boardId);

            return new BoardStateResponse
            {
                Snapshot = snapshot,
                Tail = tailActions,
                UndoMessage = null,
                RedoMessage = null,
                Participants = participants,
            };
        }

        private async Task EnsureBoardExistsAsync(Guid boardId)
        {
            var isExisting = await boardService.IsBoardExistAsync(boardId);
            if (!isExisting)
            {
                throw new NotFoundException(nameof(Board), boardId);
            }
        }
    }
}
