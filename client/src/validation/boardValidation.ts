export const MAX_BOARD_NAME_LENGTH = 100;

export function getBoardNameError(value: string): string | null {
    const trimmed = value.trim();
    if (trimmed.length === 0) {
        return 'Please enter a board name';
    }
    if (trimmed.length > MAX_BOARD_NAME_LENGTH) {
        return `Board name must be at most ${MAX_BOARD_NAME_LENGTH} charaster`;
    }
    return null;
}
