import { useParams } from 'react-router';
import { useIdentity } from '../context/useIdentity';

export function BoardsPage() {
    const { boardId } = useParams();
    const { identity, registrationStatus } = useIdentity();

    return (
        <main className="p-6 space-y-2">
            <h1 className="text-2xl font-bold text-foreground">
                Доска {boardId ?? ''}
            </h1>
            <p className="text-sm text-default-500">
                Участник: {identity?.name ?? 'неизвестен'} (статус:{' '}
                {registrationStatus})
            </p>
        </main>
    );
}
