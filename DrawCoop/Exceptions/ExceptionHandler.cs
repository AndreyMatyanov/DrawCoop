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

            if (exception is not NotFoundException)
                LogException(exception);

            await WriteProblemDetailsAsync(httpContext, problemDetails, cancellationToken);
            return true;
        }

        private static ProblemDetails CreateProblemDetails(int statusCode, string title, string? detail)
        {
            return new() { Status = statusCode, Title = title, Detail = detail };
        }

        private void LogException(Exception exception) =>
            logger.LogError(exception, "Необработанное исключение при выполнении запроса");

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
                    "Ресурс не найден",
                    ex.Message
                    ),

                _ => CreateProblemDetails(
                    StatusCodes.Status500InternalServerError,
                    "Внутренняя ошибка сервера",
                    null
                    )
            };
    }
}
