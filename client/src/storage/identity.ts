import { getItem, deleteItem, setItem, subscribeKey } from './safeStorage';

export const IDENTITY_STORAGE_KEY = 'drawcoop:identity';
export const MAX_NICKNAME_LENGTH = 100;

const GUID_REGEX =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export interface UserIdentity {
    id: string;
    name: string;
}

export function isValidGuid(value: unknown): value is string {
    return typeof value === 'string' && GUID_REGEX.test(value);
}

export function getNicknameError(value: string): string | null {
    const trimmed = value.trim();
    if (trimmed.length === 0) {
        return 'Please enter a nickname';
    }
    if (trimmed.length > MAX_NICKNAME_LENGTH) {
        return `Nickname must be at most ${MAX_NICKNAME_LENGTH} characters`;
    }
    return null;
}

export function isValidNickname(value: unknown): value is string {
    if (typeof value !== 'string') {
        return false;
    }
    const trimmedLength = value.trim().length;
    return trimmedLength > 0 && !(trimmedLength > MAX_NICKNAME_LENGTH);
}

export function isUserIdentity(value: unknown): value is UserIdentity {
    if (typeof value !== 'object' || value === null) {
        return false;
    }
    const candidate = value as Record<string, unknown>;
    return isValidGuid(candidate.id) && isValidNickname(candidate.name);
}

export function normalizeIdentity(identity: UserIdentity): UserIdentity {
    return {
        id: identity.id,
        name: identity.name.trim(),
    };
}

export function parseIdentity(raw: string | null): UserIdentity | null {
    if (!raw) {
        return null;
    }
    try {
        const parsed: unknown = JSON.parse(raw);
        return isUserIdentity(parsed) ? normalizeIdentity(parsed) : null;
    } catch {
        return null;
    }
}

export function loadIdentity(): UserIdentity | null {
    return parseIdentity(getItem(IDENTITY_STORAGE_KEY));
}

export function saveIdentity(identity: UserIdentity): UserIdentity {
    if (!isUserIdentity(identity)) {
        throw new Error('Invalid user identity');
    }
    const normalized = normalizeIdentity(identity);
    setItem(IDENTITY_STORAGE_KEY, JSON.stringify(normalized));
    return normalized;
}

export function removeIdentity(): void {
    deleteItem(IDENTITY_STORAGE_KEY);
}

// Form validates input beforehand; this check acts as a domain invariant guard against invalid calls.
export function createIdentity(name: string): UserIdentity {
    if (!isValidNickname(name)) {
        throw new Error(
            `Nickname must be between 1 and ${MAX_NICKNAME_LENGTH} non-whitespace characters`,
        );
    }
    return normalizeIdentity({
        id: crypto.randomUUID(),
        name,
    });
}

export function subscribeIdentity(
    listener: (identity: UserIdentity | null) => void,
): () => void {
    return subscribeKey(IDENTITY_STORAGE_KEY, (newValue) => {
        listener(parseIdentity(newValue));
    });
}

export function updateIdentityName(
    current: UserIdentity,
    name: string,
): UserIdentity {
    if (!isValidNickname(name)) {
        throw new Error(
            `Nickname must be between 1 and ${MAX_NICKNAME_LENGTH} non-whitespace characters`,
        );
    }
    return normalizeIdentity({
        id: current.id,
        name,
    });
}
