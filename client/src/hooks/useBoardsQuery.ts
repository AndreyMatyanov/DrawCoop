import { useQuery } from '@tanstack/react-query';
import { getBoards } from '../api/boardsApi';
import { boardKey } from '../query/queryKeys';

export function useBoardsQuery() {
    return useQuery({
        queryKey: boardKey.all,
        queryFn: ({ signal }) => getBoards(signal),
    });
}
