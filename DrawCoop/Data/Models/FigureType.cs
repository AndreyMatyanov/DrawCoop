using DrawCoop.Utilities;
using System.Text.Json.Serialization;

namespace DrawCoop.Data.Models
{
    [JsonConverter(typeof(CamelCaseEnumConverter))]
    public enum FigureType
    {
        Rectangle,
        Diamond,
        Ellipse,
        Arrow,
        Line,
        Freedraw,
        Text,
    }
}
