using System.Collections.Concurrent;

namespace DrawCoop.Services
{
    public class BoardLockRegistry
    {
        // Semaphores are used to ensure that only one thread can access a board at a time, preventing race conditions and ensuring data consistency.
        private readonly ConcurrentDictionary<Guid, SemaphoreSlim> boardLocks = new();

        public async Task<TResult> ExecuteWithLockAsync<TResult>(
            Guid boardId,
            Func<Task<TResult>> action,
            CancellationToken cancellationToken = default)
        {
            var boardLock = boardLocks.GetOrAdd(boardId, _ => new SemaphoreSlim(1, 1));

            // Cancel only while waiting a line
            await boardLock.WaitAsync(cancellationToken);
            try
            {
                return await action();
            }
            finally
            {
                boardLock.Release();
            }
        }
    }
}
