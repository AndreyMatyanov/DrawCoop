namespace DrawCoop.Exceptions
{
    public static class ExceptionClassifier
    {
        // keep it sync with ExceptionHandler
        public static bool IsClientError(Exception ex) => ex is
            NotFoundException or
            AlreadyConnectedException or
            NotConnectedException or
            InvalidRequestException;
    }
}
