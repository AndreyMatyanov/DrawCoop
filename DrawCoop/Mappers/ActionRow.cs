using DrawCoop.Data.Models;

namespace DrawCoop.Mapper
{
    public record ActionRow(
            int Number,
            Guid Id,
            ActionType Type,
            FigureType? FigureType,
            string Changes,
            int? UndoneActionNumber,
            Guid UserId,
            string UserName);
}
