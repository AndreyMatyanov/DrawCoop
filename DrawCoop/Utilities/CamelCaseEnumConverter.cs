using System.Text.Json;
using System.Text.Json.Serialization;

namespace DrawCoop.Utilities
{
    public class CamelCaseEnumConverter : JsonStringEnumConverter
    {
        public CamelCaseEnumConverter()
            : base(JsonNamingPolicy.CamelCase, allowIntegerValues: false)
        {
        }
    }
}
