import { useMutation } from '@tanstack/react-query';
import type { UserIdentity } from '../storage/identity';
import { updateUser } from '../api/usersApi';
import { shouldRetryTransientError } from '../query/queryClient';

export function useUserMutation(onSuccess?: (user: UserIdentity) => void) {
    return useMutation({
        mutationFn: (user: UserIdentity) => updateUser(user),
        retry: shouldRetryTransientError,
        onSuccess: (_data, variables) => {
            onSuccess?.(variables);
        },
    });
}
