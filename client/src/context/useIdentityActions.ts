import { useCallback } from 'react';
import { updateUser } from '../api/usersApi';
import {
    type UserIdentity,
    createIdentity,
    saveIdentity,
    updateIdentityName,
} from '../storage/identity';

interface IdentityActions {
    registerNewIdentity: (name: string) => Promise<void>;
    updateNickname: (name: string) => Promise<void>;
}

async function persistIdentityOnServer(candidate: UserIdentity) {
    await updateUser(candidate);
    return saveIdentity(candidate);
}

export function useIdentityActions(
    identity: UserIdentity | null,
    setIdentity: (identity: UserIdentity | null) => void,
    markAsRegistered: (userId: string) => void,
): IdentityActions {
    const commitIdentity = useCallback(
        async (candidate: UserIdentity) => {
        const saved = await persistIdentityOnServer(candidate);
        setIdentity(saved);
        markAsRegistered(saved.id);
        },
        [setIdentity, markAsRegistered],
    );

    const registerNewIdentity = useCallback(
        async (name: string) => {
        await commitIdentity(createIdentity(name));
        },
        [commitIdentity],
    );

    const updateNickname = useCallback(
        async (name: string) => {
        if (!identity) {
            throw new Error('Cannot update nickname without an active identity');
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