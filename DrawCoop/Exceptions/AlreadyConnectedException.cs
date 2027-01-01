namespace DrawCoop.Exceptions
{
    public class AlreadyConnectedException : Exception
    {
        public AlreadyConnectedException(string message)
            : base(message) { }
    }
}
