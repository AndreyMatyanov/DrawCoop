using DrawCoop.Data.Models;
using Microsoft.EntityFrameworkCore;

namespace DrawCoop.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<User> Users { get; set; }
        public DbSet<BoardAction> Actions { get; set; }
        public DbSet<Board> Boards { get; set; }
        public DbSet<Snapshot> Snapshots { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);
            modelBuilder.Entity<Snapshot>(entity =>
            {
                entity.HasIndex(s => new { s.BoardId, s.LastActionNumber }).IsUnique();
                entity.HasOne(s => s.Board).WithMany().HasForeignKey(s => s.BoardId).OnDelete(DeleteBehavior.Restrict);
            });
            modelBuilder.Entity<BoardAction>(entity =>
            {
                entity.HasIndex(ba => new { ba.BoardId, ba.Number }).IsUnique();
                entity.Property(ba => ba.Id).ValueGeneratedNever();
                entity.Property(ba => ba.FigureType).HasConversion<string>().HasMaxLength(30);
                entity.Property(ba => ba.Type).HasConversion<string>().HasMaxLength(30);
                entity.HasOne(ba => ba.Board).WithMany().HasForeignKey(ba => ba.BoardId).OnDelete(DeleteBehavior.Restrict);
                entity.HasOne(ba => ba.User).WithMany().HasForeignKey(ba => ba.UserId).OnDelete(DeleteBehavior.Restrict);
            });
            modelBuilder.Entity<User>(entity =>
            {
                entity.Property(u => u.Id).ValueGeneratedNever();
            });
            modelBuilder.Entity<Board>(entity =>
            {
                entity.HasOne(b => b.User).WithMany().HasForeignKey(b => b.UserId).OnDelete(DeleteBehavior.Restrict);
            });
        }

        protected override void ConfigureConventions(ModelConfigurationBuilder configurationBuilder)
        {
            configurationBuilder.Properties<DateTime>().HaveConversion<UtcDateTimeConverter>();
        }
    }
}
