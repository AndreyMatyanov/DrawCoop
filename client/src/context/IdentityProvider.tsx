import { createElement, useMemo, useState, type ReactNode } from 'react';
import { loadIdentity } from '../storage/identity';
import { IdentityContext, type IdentityContextValue } from './identityContext';
import { useIdentityActions } from './useIdentityActions';
import { useIdentityTabSync } from './useIdentityTabSync';
import { useStartupRegistration } from './useStartupRegistration';

export function IdentityProvider({ children }: { children: ReactNode }) {
    const [identity, setIdentity] = useState(loadIdentity);
    const {
        registrationStatus,
        registrationError,
        markAsRegistered,
        retryRegistration,
    } = useStartupRegistration(identity);

    useIdentityTabSync(setIdentity, markAsRegistered);

    const { registerNewIdentity, updateNickname } = useIdentityActions(
        identity,
        setIdentity,
        markAsRegistered,
    );

    const value: IdentityContextValue = useMemo(
        () => ({
            identity,
            registrationStatus,
            registrationError,
            registerNewIdentity,
            updateNickname,
            retryRegistration,
        }),
        [
            identity,
            registrationStatus,
            registrationError,
            registerNewIdentity,
            updateNickname,
            retryRegistration,
        ],
    );

    return createElement(IdentityContext.Provider, { value }, children);
}
