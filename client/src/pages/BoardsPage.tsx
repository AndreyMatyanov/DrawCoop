import { useBoardsQuery } from '../hooks/useBoardsQuery';
import { CreateBoardForm } from '../components/CreateBoardForm';
import { BoardList } from '../components/BoardList';
import { AppHeader } from '../components/AppHeader';

export function BoardsPage() {
    const { status, data, error, refetch } = useBoardsQuery();
    const errorMessage = error instanceof Error ? error.message : null;

    return (
        <div className="min-h-screen bg-slate-50">
            <AppHeader />

            <main className="mx-auto flex max-w-5xl flex-col gap-6 px-6 py-8">
                <section className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-sm">
                    <h1 className="mb-3 text-xl font-bold tracking-tight text-slate-900">
                        Your boards
                    </h1>
                    <CreateBoardForm />
                </section>

                <section aria-label="Boards list">
                    <BoardList
                        status={status}
                        boards={data}
                        errorMessage={errorMessage}
                        onRetry={() => {
                            void refetch();
                        }}
                    />
                </section>
            </main>
        </div>
    );
}
