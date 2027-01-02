import { Link } from 'react-router';
import type { BoardSummaryResponse } from '../api/types';
import { format, formatDistanceToNow, isValid, parseISO } from 'date-fns';
import { Card } from '@heroui/react';
import { ROUTES } from '../constants/routes';

interface BoardCardProps {
    board: BoardSummaryResponse;
}

interface FormattedDate {
    relative: string;
    exact: string;
}

function formatBoardDate(isoDate: string): FormattedDate {
    const parsed = parseISO(isoDate);
    if (!isValid(parsed)) {
        return { relative: isoDate, exact: isoDate };
    }
    return {
        relative: formatDistanceToNow(parsed, { addSuffix: true }),
        exact: format(parsed, 'PPpp'),
    };
}

export function BoardCard({ board }: BoardCardProps) {
    const createdDate = formatBoardDate(board.createdAt);

    return (
        <Link
            to={ROUTES.board(board.id)}
            className="group block rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
            <Card className="h-full border border-slate-200/80 shadow-sm transition-all duration-150 group-hover:-translate-y-0.5 group-hover:border-slate-300 group-hover:shadow-md">
                <Card.Header className="pb-2">
                    <Card.Title className="text-base font-semibold text-slate-900 wrap-break-word line-clamp-1 group-hover:text-accent transition-colors">
                        {board.name}
                    </Card.Title>
                </Card.Header>

                <Card.Content className="pt-2 flex flex-col gap-1 text-xs text-slate-500">
                    <p className="truncate">
                        Created by{' '}
                        <span className="font-medium">{board.authorName}</span>
                    </p>
                    <time
                        dateTime={board.createdAt}
                        title={createdDate.exact}
                        className="text-slate-400"
                    >
                        {createdDate.relative}
                    </time>
                </Card.Content>
            </Card>
        </Link>
    );
}
