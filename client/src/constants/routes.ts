export const ROUTES = {
    root: '/',
    welcome: '/welcome',
    boards: '/boards',
    boardPattern: '/boards/:boardId',
    board: (boardId: string): string =>
        `/boards/${encodeURIComponent(boardId)}`,
} as const;
