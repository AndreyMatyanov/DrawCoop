using DrawCoop.DTOs;
using DrawCoop.Exceptions;
using DrawCoop.Utilities;

namespace DrawCoop.Services
{
    public class BoardConnectionRegistry
    {
        private readonly Lock registryLock = new();

        private readonly Dictionary<Guid, Dictionary<Guid, ParticipantConnections>> participantsByBoard = new();
        private readonly Dictionary<string, ConnectionBinding> bindingsByConnection = new();

        private record ParticipantConnections
        {
            public required ParticipantResponse Participant { get; init; }
            public required HashSet<string> ConnectionIds { get; init; }
        }

        public bool AddConnection(Guid boardId, Guid userId, string userName, string connectionId)
        {
            lock (registryLock)
            {
                if (bindingsByConnection.ContainsKey(connectionId))
                {
                    throw new AlreadyConnectedException("You are already connected to a board");
                }

                var participants = GetOrCreateBoardParticipants(boardId);
                var (entry, isNew) = GetOrCreateParticipantConnection(participants, userId, userName);
                entry.ConnectionIds.Add(connectionId);
                bindingsByConnection[connectionId] = new ConnectionBinding { BoardId = boardId, UserId = userId };
                return isNew;
            }
        }

        public ConnectionRemovalResult? RemoveConnection(string connectionId)
        {
            lock (registryLock)
            {
                if (!bindingsByConnection.Remove(connectionId, out var binding))
                {
                    return null;
                }

                var userLeftBoard = RemoveParticipantConnection(binding, connectionId);
                return new ConnectionRemovalResult
                {
                    BoardId = binding.BoardId,
                    UserId = binding.UserId,
                    UserLeftBoard = userLeftBoard
                };
            }
        }

        public List<ParticipantResponse> GetParticipants(Guid boardId)
        {
            lock (registryLock)
            {
                if (!participantsByBoard.TryGetValue(boardId, out var participants))
                {
                    return [];
                }

                return participants.Values.Select(p => p.Participant).ToList();
            }
        }

        public ConnectionBinding GetBinding(string connectionId)
        {
            lock (registryLock)
            {
                if (!bindingsByConnection.TryGetValue(connectionId, out var binding))
                {
                    throw new NotConnectedException("You are not connected to any board");
                }

                return binding;
            }
        }

        public string GetParticipantName(Guid boardId, Guid userId)
        {
            lock (registryLock)
            {
                var entry = FindParticipantConnections(boardId, userId);
                return entry.Participant.UserName;
            }
        }

        // call only in lock
        private ParticipantConnections FindParticipantConnections(Guid boardId, Guid userId)
        {
            if (!participantsByBoard.TryGetValue(boardId, out var participants)
                || !participants.TryGetValue(userId, out var entry))
            {
                throw new NotConnectedException("You are not connected to this board");
            }
            return entry;
        }

        // call only in lock
        private Dictionary<Guid, ParticipantConnections> GetOrCreateBoardParticipants(Guid boardId)
        {
            if (!participantsByBoard.TryGetValue(boardId, out var participants))
            {
                participants = new();
                participantsByBoard[boardId] = participants;
            }

            return participants;
        }

        private (ParticipantConnections Entry, bool IsNew) GetOrCreateParticipantConnection(
            Dictionary<Guid, ParticipantConnections> participants,
            Guid userId,
            string userName)
        {
            if (!participants.TryGetValue(userId, out var existing))
            {
                var created = CreateParticipantConnections(userId, userName);
                participants[userId] = created;
                return (created, true);
            }

            var update = UpdateParticipantNameIfChanged(participants, existing, userId, userName);
            return (update, false);
        }

        private static ParticipantConnections CreateParticipantConnections(Guid userId, string userName)
        {
            return new()
            {
                Participant = new ParticipantResponse
                {
                    UserId = userId,
                    UserName = userName,
                    Color = ParticipantColors.GetColor(userId),
                },
                ConnectionIds = new HashSet<string>(),
            };
        }

        private static ParticipantConnections UpdateParticipantNameIfChanged(
            Dictionary<Guid, ParticipantConnections> participants,
            ParticipantConnections existing,
            Guid userId,
            string userName)
        {
            if (existing.Participant.UserName == userName)
            {
                return existing;
            }

            var updated = existing with
            {
                Participant = existing.Participant with { UserName = userName }
            };
            participants[userId] = updated;
            return updated;
        }

        // call only in lock
        private bool RemoveParticipantConnection(ConnectionBinding binding, string connectionId)
        {
            if (!participantsByBoard.TryGetValue(binding.BoardId, out var participants)
                || !participants.TryGetValue(binding.UserId, out var entry))
            {
                return false;
            }

            entry.ConnectionIds.Remove(connectionId);
            if (entry.ConnectionIds.Count > 0)
            {
                return false;
            }

            RemoveEmptyUserAndBoard(participants, binding);
            return true;
        }

        private void RemoveEmptyUserAndBoard(Dictionary<Guid, ParticipantConnections> participants,
            ConnectionBinding binding)
        {
            participants.Remove(binding.UserId);
            if (participants.Count == 0)
                participantsByBoard.Remove(binding.BoardId);
        }
    }

    public record ConnectionRemovalResult
    {
        public required Guid BoardId { get; init; }
        public required Guid UserId { get; init; }
        public required bool UserLeftBoard { get; init; }
    }

    public record ConnectionBinding
    {
        public required Guid BoardId { get; init; }
        public required Guid UserId { get; init; }
    }

}
