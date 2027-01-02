import { useContext } from 'react';
import { IdentityContext, type IdentityContextValue } from './identityContext';

const MAX_NICKNAME_LENGTH = 100;

export function useIdentity(): IdentityContextValue {
    const context = useContext(IdentityContext);
    if (context === null) {
        throw new Error('useIdentity must be used within an IdentityProvider');
    }
    return context;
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
    return typeof value === 'string' && getNicknameError(value) === null;
}
