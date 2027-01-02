import axios from 'axios';
import type { ProblemDetails } from './types';

export type ApiErrorKind =
    'http' | 'network' | 'timeout' | 'canceled' | 'unknown';

export class ApiError extends Error {
    readonly kind: ApiErrorKind;
    readonly status: number | null;

    constructor(
        kind: ApiErrorKind,
        message: string,
        status: number | null = null,
    ) {
        super(message);
        this.name = 'ApiError';
        this.kind = kind;
        this.status = status;
    }

    get isCanceled(): boolean {
        return this.kind === 'canceled';
    }
}

function firstNonEmptyString(...values: unknown[]): string | null {
    for (const value of values) {
        if (typeof value === 'string' && value.trim().length > 0) {
            return value.trim();
        }
    }
    return null;
}

function extractValidationError(errors: unknown): string | null {
    if (typeof errors !== 'object' || errors === null) {
        return null;
    }
    for (const fieldMessages of Object.values(errors)) {
        if (Array.isArray(fieldMessages)) {
            const message = firstNonEmptyString(...fieldMessages);
            if (message !== null) {
                return message;
            }
        }
    }
    return null;
}

function isProblemDetails(value: unknown): value is ProblemDetails {
    if (typeof value !== 'object' || value === null) {
        return false;
    }
    const candidate = value as Record<string, unknown>;
    return (
        typeof candidate.detail === 'string' ||
        typeof candidate.title === 'string' ||
        (typeof candidate.errors === 'object' && candidate.errors !== null)
    );
}

function extractHttpErrorMessage(data: unknown, status: number): string {
    if (isProblemDetails(data)) {
        const validationMessage = extractValidationError(data.errors);
        const message = firstNonEmptyString(
            data.detail,
            validationMessage,
            data.title,
        );
        if (message !== null) {
            return message;
        }
    }
    const rawText = firstNonEmptyString(data);
    return rawText ?? `Server responded with status ${status}`;
}

export function normalizeAxiosError(error: unknown): ApiError {
    if (error instanceof ApiError) {
        return error;
    }
    if (!axios.isAxiosError(error)) {
        return new ApiError('unknown', 'Unexpected application error');
    }
    if (axios.isCancel(error) || error.code === 'ERR_CANCELED') {
        return new ApiError('canceled', 'Request was canceled');
    }
    if (error.code === 'ECONNABORTED') {
        return new ApiError(
            'timeout',
            'Server took too long to respond. Please try again.',
        );
    }
    if (error.response) {
        const status = error.response.status;
        return new ApiError(
            'http',
            extractHttpErrorMessage(error.response.data, status),
            status,
        );
    }
    return new ApiError(
        'network',
        'Server is unavailable. Check your connection.',
    );
}
