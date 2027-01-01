using DrawCoop.Data.Models;
using DrawCoop.DTOs;

namespace DrawCoop.Services
{
    public interface ISnapshotService
    {
        public Task<SnapshotResponse> GetLatestSnapshotByBoardIdAsync(Guid id);
    }
}
