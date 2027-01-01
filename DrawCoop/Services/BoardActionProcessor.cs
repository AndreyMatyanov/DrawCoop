using DrawCoop.DTOs;
using DrawCoop.Validators;

namespace DrawCoop.Services
{
    public class BoardActionProcessor : IBoardActionProcessor
    {
        private readonly BoardLockRegistry lockRegistry;
        private readonly IBoardActionRecorder recorder;

        public BoardActionProcessor(BoardLockRegistry lockRegistry, IBoardActionRecorder recorder)
        {
            this.lockRegistry = lockRegistry;
            this.recorder = recorder;
        }

        public Task<BoardActionResponse> ProcessAsync(
            ConnectionBinding binding, 
            SendBoardActionRequest request, 
            CancellationToken cancellationToken = default)
        {
            BoardActionValidator.Validate(request);
            return lockRegistry.ExecuteWithLockAsync(
                binding.BoardId,
                () => recorder.RecordAsync(binding, request),
                cancellationToken);
        }
    }
}
