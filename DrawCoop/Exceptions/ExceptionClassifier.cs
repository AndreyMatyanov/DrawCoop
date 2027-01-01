namespace DrawCoop.Exceptions
{
    public class ExceptionClassifier
    {
        public static bool IsClientError(Exception ex) => ex is
            NotFoundException or
            AlreadyConnectedException or
            NotConnectedException;
    }
}
