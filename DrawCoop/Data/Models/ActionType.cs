using DrawCoop.Utilities;
using System.Text.Json.Serialization;

namespace DrawCoop.Data.Models
{
    [JsonConverter(typeof(CamelCaseEnumConverter))]
    public enum ActionType
    {
        Create,
        Move,
        Resize,
        Rotate,
        Style,
        Text,
        Delete,
        Undo,
    }
}
