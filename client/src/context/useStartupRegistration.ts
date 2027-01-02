import { useCallback, useEffect, useState } from 'react';
import { type UserIdentity } from '../storage/identity';
import type { RegistrationStatus } from './identityContext';
import { useUserMutation } from './useUserMutation';

interface StartupRegistrationResult {
    registrationStatus: RegistrationStatus;
    registrationError: string | null;
    markAsRegistered: (userId: string) => void;
    retryRegistration: () => void;
}

function toErrorMessage(error: unknown): string {
    return error instanceof Error
        ? error.message
        : 'Failed to register user profile';
}

function deriveRegistrationStatus(
    identity: UserIdentity | null,
    confirmedId: string | null,
    hasErrorForCurrentUser: boolean,
): RegistrationStatus {
    if (!identity) {
        return 'idle';
    }
    if (confirmedId === identity.id) {
        return 'registered';
    }
    if (hasErrorForCurrentUser) {
        return 'error';
    }
    return 'syncing';
}

export function useStartupRegistration(
    identity: UserIdentity | null,
): StartupRegistrationResult {
    const [confirmedId, setConfirmedId] = useState<string | null>(null);

    const handleSuccess = useCallback((user: UserIdentity): void => {
        setConfirmedId(user.id);
    }, []);

    const { mutate, isError, error, variables, reset } =
        useUserMutation(handleSuccess);

    useEffect(() => {
        if (!identity || confirmedId === identity.id) {
            return;
        }
        mutate(identity);
    }, [identity, confirmedId, mutate]);

    const markAsRegistered = useCallback(
        (userId: string): void => {
            setConfirmedId(userId);
            reset();
        },
        [reset],
    );

    const retryRegistration = useCallback((): void => {
        if (!identity) {
            return;
        }
        mutate(identity);
    }, [identity, mutate]);

    const hasErrorForCurrentUser = Boolean(
        identity && isError && variables?.id === identity.id,
    );

    const registrationStatus = deriveRegistrationStatus(
        identity,
        confirmedId,
        hasErrorForCurrentUser,
    );
    const registrationError =
        registrationStatus === 'error' ? toErrorMessage(error) : null;

    return {
        registrationStatus,
        registrationError,
        markAsRegistered,
        retryRegistration,
    };
}
