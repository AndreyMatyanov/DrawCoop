using DrawCoop.Data;
using DrawCoop.DTOs;
using System.Text.Json;
using Microsoft.EntityFrameworkCore;

namespace DrawCoop.Services
{
    public class SnapshotService : ISnapshotService
    {
        private readonly AppDbContext context;
        public SnapshotService(AppDbContext context)
        {
            this.context = context;
        }
        public async Task<SnapshotResponse> GetLatestSnapshotByBoardIdAsync(Guid boardId)
        {
            var snapshotRow = await context.Snapshots
                .Where(s => s.BoardId == boardId)
                .OrderByDescending(s => s.LastActionNumber)
                .Select(s => new { s.LastActionNumber, s.Figures })
                .FirstOrDefaultAsync();

            return snapshotRow is null
                ? CreateEmptySnapshot()
                : CreateSnapshotResponse(snapshotRow.LastActionNumber, snapshotRow.Figures);
        }

        private static SnapshotResponse CreateSnapshotResponse(int lastActionNumber, string figuresJson)
        {
            using var document = JsonDocument.Parse(figuresJson);
            return new SnapshotResponse
            {
                LastActionNumber = lastActionNumber,
                Figures = document.RootElement.Clone()
            };
        }

        private static SnapshotResponse CreateEmptySnapshot() =>
            CreateSnapshotResponse(0, "[]");
    }
}
