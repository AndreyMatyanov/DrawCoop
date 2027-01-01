using DrawCoop.DTOs;
using DrawCoop.Services;
using Microsoft.AspNetCore.SignalR;

namespace DrawCoop.Hubs
{
    public class BoardHub : Hub
    {
        private readonly BoardConnectionRegistry registry;
        private readonly IUserService userService;
        private readonly IBoardStateService boardStateService;
        private readonly IBoardActionProcessor actionProcessor;
        private readonly ILogger<BoardHub> logger;

        public BoardHub(
            BoardConnectionRegistry registry,
            IBoardStateService boardStateService,
            IBoardActionProcessor actionProcessor,
            IUserService userService,
            ILogger<BoardHub> logger
            )
        {
            this.registry = registry;
            this.boardStateService = boardStateService;
            this.actionProcessor = actionProcessor;
            this.userService = userService;
            this.logger = logger;
        }

        public async Task<BoardStateResponse> ConnectToBoard(Guid boardId, Guid userId)
        {
            var userName = await userService.GetUserNameByIdAsync(userId);
            var isNewParticipant = registry.AddConnection(boardId, userId, userName, Context.ConnectionId);
            var state = await JoinGroupAndGetStateAsync(boardId, userId);
            if (isNewParticipant)
            {
                await NotifyParticipantJoinedAsync(boardId, state.Participants.FirstOrDefault(p => p.UserId == userId));
            }

            return state;
        }

        public async Task<BoardActionResponse> SendBoardAction(SendBoardActionRequest request)
        {
            var binding = registry.GetBinding(Context.ConnectionId);
            var response = await actionProcessor.ProcessAsync(binding, request, Context.ConnectionAborted);
            await NotifyActionReceivedAsync(binding.BoardId, response);
            return response;
        }

        public override async Task OnDisconnectedAsync(Exception? exception)
        {
            try
            {
                await HandleDisconnectAsync();
            }
            finally
            {
                await base.OnDisconnectedAsync(exception);
            }
        }

        private async Task HandleDisconnectAsync()
        {
            var result = registry.RemoveConnection(Context.ConnectionId);
            if (result is { UserLeftBoard: true })
            {
                await Clients.Group(GetGroupName(result.BoardId))
                    .SendAsync(BoardHubEvents.ParticipantLeft, result.UserId);
            }
        }

        private async Task<BoardStateResponse> JoinGroupAndGetStateAsync(Guid boardId, Guid userId)
        {
            try
            {
                await Groups.AddToGroupAsync(Context.ConnectionId, GetGroupName(boardId), Context.ConnectionAborted);
                return await boardStateService.GetBoardStateAsync(boardId, userId);
            }
            catch
            {
                await RollbackConnectionAsync(boardId);
                throw;
            }
        }

        private async Task RollbackConnectionAsync(Guid boardId)
        {
            registry.RemoveConnection(Context.ConnectionId);
            await Groups.RemoveFromGroupAsync(Context.ConnectionId, GetGroupName(boardId));
        }

        private async Task NotifyParticipantJoinedAsync(Guid boardId, ParticipantResponse? participant)
        {
            if (participant is null) return;
            try
            {
                await Clients.OthersInGroup(GetGroupName(boardId))
                    .SendAsync(BoardHubEvents.ParticipantJoined, participant, Context.ConnectionAborted);
            }
            catch (Exception ex)
            {
                logger.LogError(ex, "Failed to notify participants of board {BoardId} about the entry of {UserId}", boardId, participant.UserId);
            }
        }

        private async Task NotifyActionReceivedAsync(Guid boardId, BoardActionResponse action)
        {
            try
            {
                await Clients.OthersInGroup(GetGroupName(boardId))
                    .SendAsync(BoardHubEvents.ActionReceived, action);
            }
            catch (Exception ex)
            {
                logger.LogError(ex, "Failed to notify participants of board {BoardId} about the action {ActionId}", boardId, action.Id);
            }
        }

        private static string GetGroupName(Guid boardId) => $"board-{boardId}";
    }
}
