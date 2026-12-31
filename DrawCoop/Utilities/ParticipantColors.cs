namespace DrawCoop.Utilities
{
    public static class ParticipantColors
    {
        private const int ColorWheelDegrees = 360;
        private const int Saturation = 70;
        private const int Lightness = 50;
        public static string GetColor(Guid userId)
        {
            uint number = BitConverter.ToUInt32(userId.ToByteArray(), 0);
            return $"hsl({number % ColorWheelDegrees}, {Saturation}%, {Lightness}%)";
        }
    }
}
