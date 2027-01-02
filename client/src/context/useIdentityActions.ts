import { useCallback } from 'react';
import {
    type UserIdentity,
    createIdentity,
    saveIdentity,
    updateIdentityName,
} from '../storage/identity';
import { useUserMutation } from './useUserMutation';

interface IdentityActions {
    registerNewIdentity: (name: string) => Promise<void>;
    updateNickname: (name: string) => Promise<void>;
}

export function useIdentityActions(
    identity: UserIdentity | null,
    setIdentity: (identity: UserIdentity | null) => void,
    markAsRegistered: (userId: string) => void,
): IdentityActions {
    const handleServerSuccess = useCallback(
        (user: UserIdentity): void => {
            markAsRegistered(user.id);
        },
        [markAsRegistered],
    );

    const { mutateAsync } = useUserMutation(handleServerSuccess);

    const commitIdentity = useCallback(
        async (candidate: UserIdentity): Promise<void> => {
            await mutateAsync(candidate);
            setIdentity(saveIdentity(candidate));
        },
        [mutateAsync, setIdentity],
    );

    const registerNewIdentity = useCallback(
        async (name: string): Promise<void> => {
            await commitIdentity(createIdentity(name));
        },
        [commitIdentity],
    );

    const updateNickname = useCallback(
        async (name: string): Promise<void> => {
            if (!identity) {
                throw new Error(
                    'Cannot update nickname without an active identity',
                );
            }
            await commitIdentity(updateIdentityName(identity, name));
        },
        [identity, commitIdentity],
    );

    return {
        registerNewIdentity,
        updateNickname,
    };
}
