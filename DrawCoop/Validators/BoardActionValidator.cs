using DrawCoop.Data.Models;
using DrawCoop.DTOs;
using DrawCoop.Exceptions;
using System.Text.Json;

namespace DrawCoop.Validators
{
    public static class BoardActionValidator
    {
        private const int MaxChangesCount = 100;

        public static void Validate(SendBoardActionRequest request)
        {
            ValidateId(request.Id);
            ValidateActionType(request.Type);
            ValidateChanges(request.Changes);
            int countOfChanges = request.Changes.GetArrayLength();
            ValidateFigureType(countOfChanges, request.FigureType);
        }

        private static void ValidateId(Guid id)
        {
            if (id == Guid.Empty)
            {
                throw new InvalidRequestException("Action Id cannot be empty");
            }
        }

        private static void ValidateActionType(ActionType type)
        {
            if (!Enum.IsDefined(type) || type is ActionType.Undo)
            {
                throw new InvalidRequestException($"Invalid action type: {type}");
            }
        }

        private static void ValidateFigureType(int countOfChanges, FigureType? figureType)
        {
            if (countOfChanges == 1 && figureType is null)
            {
                throw new InvalidRequestException("FigureType is required for a single-figure action.");
            }
            if (countOfChanges > 1 && figureType is not null)
            {
                throw new InvalidRequestException("FigureType must be null for a multi-figure action.");
            }
            if (figureType is not null && !Enum.IsDefined(figureType.Value))
            {
                throw new InvalidRequestException($"Invalid FigureType value '{figureType}'.");
            }
        }

        private static void ValidateChanges(JsonElement changes)
        {
            if (changes.ValueKind != JsonValueKind.Array)
            {
                throw new InvalidRequestException("Changes must be a JSON array");
            }
            int countOfChanges = changes.GetArrayLength();
            if (countOfChanges == 0 || countOfChanges > MaxChangesCount)
            {
                throw new InvalidRequestException($"Changes array must contain between 1 and {MaxChangesCount} elements");
            }
        }
    }
}
