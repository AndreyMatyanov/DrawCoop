using Microsoft.EntityFrameworkCore.Storage.ValueConversion;

namespace DrawCoop.Data
{
    public class UtcDateTimeConverter : ValueConverter<DateTime, DateTime>
    {
        public UtcDateTimeConverter() : base(
            toDatabase => toDatabase,
            fromDatabase => DateTime.SpecifyKind(fromDatabase, DateTimeKind.Utc)
            )
        { }
    }
}
