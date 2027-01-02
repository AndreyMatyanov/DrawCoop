import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useIdentity } from '../context/useIdentity';
import { createBoard } from '../api/boardsApi';
import { boardKey } from '../query/queryKeys';

export function useCreateBoardMutation() {
    const { identity } = useIdentity();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (rawName: string) => {
            // this is safeguard
            if (!identity) {
                throw new Error(
                    'Cannot create a boart without an active identity',
                );
            }
            return createBoard({
                name: rawName.trim(),
                userId: identity.id,
            });
        },
        retry: false,
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: boardKey.all });
        },
    });
}
