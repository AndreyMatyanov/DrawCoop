import { Button, Card, Skeleton } from '@heroui/react';
import type { QueryStatus } from '@tanstack/react-query';
import type { BoardSummaryResponse } from '../api/types';
import { BoardCard } from './BoardCard';

interface BoardListProps {
    status: QueryStatus;
    boards: BoardSummaryResponse[] | undefined;
    errorMessage: string | null;
    onRetry: () => void;
}

const SKELETON_COUNT = 6;

function BoardListSkeleton() {
    return (
        <div
            aria-busy="true"
            aria-label="Loading boards"
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
            {Array.from({ length: SKELETON_COUNT }, (_, index) => (
                <Card
                    key={index}
                    className="border border-slate-200/80 shadow-sm"
                >
                    <Card.Header className="pb-2">
                        <Skeleton className="h-5 w-3/4 rounded-md" />
                    </Card.Header>
                    <Card.Content className="flex flex-col gap-2 pt-2">
                        <Skeleton className="h-3.5 w-1/2 rounded-md" />
                        <Skeleton className="h-3 w-1/3 rounded-md" />
                    </Card.Content>
                </Card>
            ))}
        </div>
    );
}

function BoardListError({
    message,
    onRetry,
}: {
    message: string;
    onRetry: () => void;
}) {
    return (
        <div
            role="alert"
            className="flex flex-col items-center justify-center gap-4 rounded-xl border border-danger-200 bg-danger-50/70 p-8 text-center"
        >
            <div className="space-y-1">
                <p className="text-base font-semibold text-danger-800">
                    Failed to load boards
                </p>
                <p className="text-sm text-danger-700">{message}</p>
            </div>
            <Button onPress={onRetry} size="sm" variant="secondary">
                Try again
            </Button>
        </div>
    );
}

function BackgroundRefreshBanner({
    message,
    onRetry,
}: {
    message: string;
    onRetry: () => void;
}) {
    return (
        <div
            role="alert"
            className="mb-4 flex flex-col gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900 sm:flex-row sm:items-center sm:justify-between"
        >
            <span>
                <span className="font-semibold">Could not refresh boards:</span>{' '}
                {message}
            </span>
            <Button
                onPress={onRetry}
                size="sm"
                variant="secondary"
                className="shrink-0"
            >
                Retry
            </Button>
        </div>
    );
}

function EmptyBoardsMessage() {
    return (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white/60 p-12 text-center">
            <p className="text-base font-medium text-slate-800">
                No boards yet
            </p>
            <p className="mt-1 text-sm text-slate-500">
                Create your first whiteboard above to start sketching together.
            </p>
        </div>
    );
}

export function BoardList({
    status,
    boards,
    errorMessage,
    onRetry,
}: BoardListProps) {
    if (boards === undefined) {
        if (status === 'error') {
            return (
                <BoardListError
                    message={
                        errorMessage ??
                        'Unable to fetch boards. Please check your connection.'
                    }
                    onRetry={onRetry}
                />
            );
        }
        return <BoardListSkeleton />;
    }

    const refreshErrorBanner =
        status === 'error' ? (
            <BackgroundRefreshBanner
                message={
                    errorMessage ??
                    'Showing cached list. Check your connection.'
                }
                onRetry={onRetry}
            />
        ) : null;

    if (boards.length === 0) {
        return (
            <>
                {refreshErrorBanner}
                <EmptyBoardsMessage />
            </>
        );
    }

    return (
        <>
            {refreshErrorBanner}
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {boards.map((board) => (
                    <li key={board.id} className="min-w-0">
                        <BoardCard board={board} />
                    </li>
                ))}
            </ul>
        </>
    );
}
