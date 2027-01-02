import { QueryClient } from '@tanstack/react-query';
import { ApiError } from '../api/apiError';

const DEFAULT_STALE_TIME_MS = 15_000;
const TRANSIENT_HTTP_STATUSES = new Set([502, 503, 504]);
const MAX_TRANSIENT_RETRIES = 2;

export function isTransientError(error: unknown): boolean {
    if (!(error instanceof ApiError)) {
        return false;
    }
    if (error.kind === 'network' || error.kind === 'timeout') {
        return true;
    }
    return (
        error.kind === 'http' &&
        typeof error.status === 'number' &&
        TRANSIENT_HTTP_STATUSES.has(error.status)
    );
}

export function shouldRetryTransientError(
    failureCount: number,
    error: unknown,
): boolean {
    return failureCount < MAX_TRANSIENT_RETRIES && isTransientError(error);
}
export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: DEFAULT_STALE_TIME_MS,
            refetchOnWindowFocus: true,
            retry: shouldRetryTransientError,
        },
    },
});
