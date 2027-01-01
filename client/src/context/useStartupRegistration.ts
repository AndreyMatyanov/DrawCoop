import { useCallback, useEffect, useRef, useState } from 'react';
import { ApiError } from '../api/apiError';
import { updateUser } from '../api/usersApi';
import { type UserIdentity } from '../storage/identity';
import type { RegistrationStatus } from './identityContext';

interface SyncErrorRecord {
    userId: string;
    message: string;
}

interface StartupRegistrationResult {
    registrationStatus: RegistrationStatus;
    registrationError: string | null;
    markAsRegistered: (userId: string) => void;
    retryRegistration: () => Promise<void>;
}

function toErrorMessage(error: unknown): string {
    return error instanceof Error ? error.message : 'Failed to register user profile';
}

function deriveRegistrationStatus(
    identity: UserIdentity | null,
    confirmedId: string | null,
    syncError: SyncErrorRecord | null,
): RegistrationStatus {
    if (!identity) {
        return 'idle';
    }
    if (confirmedId === identity.id) {
        return 'registered';
    }
    if (syncError?.userId === identity.id) {
        return 'error';
    }
    return 'syncing';
}

export function useStartupRegistration(identity: UserIdentity | null): StartupRegistrationResult {
    const [confirmedId, setConfirmedId] = useState<string | null>(null);
    const [syncError, setSyncError] = useState<SyncErrorRecord | null>(null);
    const requestSeqRef = useRef(0);

    const handleSyncSuccess = useCallback((requestId: number, userId: string): void => {
        if (requestSeqRef.current !== requestId) {
        return;
        }
        setConfirmedId(userId);
        setSyncError(null);
    }, []);

    const handleSyncError = useCallback((requestId: number, userId: string, error: unknown): void => {
        if ((error instanceof ApiError && error.isCanceled) || requestSeqRef.current !== requestId) {
        return;
        }
        setSyncError({ userId, message: toErrorMessage(error) });
    }, []);

    const runSync = useCallback(
        async (target: UserIdentity, signal?: AbortSignal): Promise<void> => {
        const requestId = ++requestSeqRef.current;
        try {
            await updateUser(target, signal);
            handleSyncSuccess(requestId, target.id);
        } catch (error) {
            handleSyncError(requestId, target.id, error);
        }
        },
        [handleSyncSuccess, handleSyncError],
    );

    useEffect(() => {
        if (!identity || confirmedId === identity.id) {
        return;
        }
        const controller = new AbortController();
        void runSync(identity, controller.signal);

        return () => {
        controller.abort();
        };
    }, [identity, confirmedId, runSync]);

    const markAsRegistered = useCallback((userId: string): void => {
        requestSeqRef.current += 1;
        setConfirmedId(userId);
        setSyncError(null);
    }, []);

    const retryRegistration = useCallback(async (): Promise<void> => {
        if (!identity) {
        return;
        }
        setSyncError(null);
        await runSync(identity);
    }, [identity, runSync]);

    const registrationStatus = deriveRegistrationStatus(identity, confirmedId, syncError);
    const registrationError = registrationStatus === 'error' ? (syncError?.message ?? null) : null;

    return {
        registrationStatus,
        registrationError,
        markAsRegistered,
        retryRegistration,
    };
}