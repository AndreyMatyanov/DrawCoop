using DrawCoop.Exceptions;
using Microsoft.AspNetCore.SignalR;

namespace DrawCoop.Hubs
{
    public class HubExceptionFilter : IHubFilter
    {
        private readonly ILogger<HubExceptionFilter> logger;

        public HubExceptionFilter(ILogger<HubExceptionFilter> logger)
        {
            this.logger = logger;
        }

        public async ValueTask<object?> InvokeMethodAsync(
            HubInvocationContext invocationContext,
            Func<HubInvocationContext, ValueTask<object?>> next)
        {
            try
            {
                return await next(invocationContext);
            }
            catch (OperationCanceledException)
            {
                throw;
            }
            catch (HubException)
            {
                throw;
            }
            catch (Exception ex) when (ExceptionClassifier.IsClientError(ex))
            {
                throw new HubException(ex.Message);
            }
            catch (Exception ex)
            {
                logger.LogError(ex, "Error executing hub method {HubMethodName}", invocationContext.HubMethod);
                throw new HubException("Internal server error");
            }
        }
    }
}
