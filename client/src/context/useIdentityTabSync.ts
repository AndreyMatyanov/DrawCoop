import { useEffect } from 'react';
import { subscribeIdentity, type UserIdentity } from '../storage/identity';

export function useIdentityTabSync(
    setIdentity: (identity: UserIdentity | null) => void,
    markAsRegistered: (userId: string) => void,
): void {
    useEffect(() => {
        return subscribeIdentity((updated) => {
            setIdentity(updated);
            if (updated) {
                markAsRegistered(updated.id);
            }
        });
    }, [setIdentity, markAsRegistered]);
}
