interface LocationLike {
    pathname?: unknown;
    search?: unknown;
    hash?: unknown;
}

const DEFAULT_RETURN_PATH = '/boards';
const WELCOME_PATH = '/welcome';
const CONTROL_CHARS_REGEX = /[\u0000-\u001F\u007F]/;

function isSafeInternalPath(pathname: string): boolean {
    if (!pathname.startsWith('/') || pathname.startsWith('//')) {
        return false;
    }
    if (pathname.includes('\\') || pathname.includes('://')) {
        return false;
    }
    if (CONTROL_CHARS_REGEX.test(pathname)) {
        return false;
    }
    if (pathname === WELCOME_PATH || pathname.startsWith(`${WELCOME_PATH}/`)) {
        return false;
    }
    return true;
}

function sanitizeSuffix(value: unknown): string {
    if (typeof value !== 'string') {
        return '';
    }
    if (value.includes('\\') || CONTROL_CHARS_REGEX.test(value)) {
        return '';
    }
    return value;
}

export function resolveSafeReturnPath(state: unknown): string {
    if (typeof state !== 'object' || state === null) {
        return DEFAULT_RETURN_PATH;
    }

    const from = (state as { from?: LocationLike }).from;
    if (
        !from ||
        typeof from.pathname !== 'string' ||
        !isSafeInternalPath(from.pathname)
    ) {
        return DEFAULT_RETURN_PATH;
    }

    const search = sanitizeSuffix(from.search);
    const hash = sanitizeSuffix(from.hash);

    return `${from.pathname}${search}${hash}`;
}
