import { httpClient } from './httpClient';
import type { BoardSummaryResponse, CreateBoardRequest } from './types';

export async function getBoards(
    signal?: AbortSignal,
): Promise<BoardSummaryResponse[]> {
    const { data } = await httpClient.get<BoardSummaryResponse[]>('/boards', {
        signal,
    });
    return data;
}

export async function createBoard(
    request: CreateBoardRequest,
    signal?: AbortSignal,
): Promise<BoardSummaryResponse> {
    const { data } = await httpClient.post<BoardSummaryResponse>(
        '/boards',
        request,
        { signal },
    );
    return data;
}
