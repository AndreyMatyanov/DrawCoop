using Microsoft.AspNetCore.Diagnostics;
using Microsoft.AspNetCore.Mvc;

namespace DrawCoop.Exceptions
{
    public class ExceptionHandler : IExceptionHandler
    {
        private readonly ILogger<ExceptionHandler> logger;
        public ExceptionHandler(ILogger<ExceptionHandler> logger)
        {
            this.logger = logger;
        }

        public async ValueTask<bool> TryHandleAsync(HttpContext httpContext, Exception exception, CancellationToken cancellationToken)
        {
            var problemDetails = MapExceptionToProblemDetails(exception);

            if (IsServerError(problemDetails.Status))
            {
                LogException(exception);
            }

            await WriteProblemDetailsAsync(httpContext, problemDetails, cancellationToken);
            return true;
        }

        private static bool IsServerError(int? status)
        {
            return status is >= StatusCodes.Status500InternalServerError || status is null;
        }

        private static ProblemDetails CreateProblemDetails(int statusCode, string title, string? detail)
        {
            return new() { Status = statusCode, Title = title, Detail = detail };
        }

        private void LogException(Exception exception) =>
            logger.LogError(exception, "Unhandled exception during request execution");

        private static Task WriteProblemDetailsAsync(HttpContext httpContext, ProblemDetails problemDetails, CancellationToken cancellationToken)
        {
            httpContext.Response.StatusCode = problemDetails.Status ?? StatusCodes.Status500InternalServerError;
            return httpContext.Response.WriteAsJsonAsync(problemDetails, cancellationToken);
        }

        private static ProblemDetails MapExceptionToProblemDetails(Exception exception) =>
            exception switch
            {
                NotFoundException ex => CreateProblemDetails(
                    StatusCodes.Status404NotFound,
                    "Resource not found",
                    ex.Message
                    ),

                BadHttpRequestException ex => CreateProblemDetails(
                    ex.StatusCode,
                    "Invalid request",
                    "Invalid data in request"
                    ),

                AlreadyConnectedException ex => CreateProblemDetails(
                    StatusCodes.Status409Conflict,
                    "Already connected",
                    ex.Message
                    ),

                NotConnectedException ex => CreateProblemDetails(
                    StatusCodes.Status409Conflict,
                    "No connections",
                    ex.Message
                    ),

                InvalidRequestException ex => CreateProblemDetails(
                    StatusCodes.Status400BadRequest,
                    "Invalid request",
                    ex.Message
                    ),

                _ => CreateProblemDetails(
                    StatusCodes.Status500InternalServerError,
                    "Internal Server Error",
                    null
                    )
            };
    }
}
