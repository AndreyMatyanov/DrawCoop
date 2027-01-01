import { createContext } from 'react';
import type { UserIdentity } from '../storage/identity';

export type RegistrationStatus = 'idle' | 'syncing' | 'registered' | 'error';

export interface IdentityContextValue {
    identity: UserIdentity | null;
    registrationStatus: RegistrationStatus;
    registrationError: string | null;
    registerNewIdentity: (name: string) => Promise<void>;
    updateNickname: (name: string) => Promise<void>;
    retryRegistration: () => Promise<void>;
}

export const IdentityContext = createContext(null as IdentityContextValue | null);