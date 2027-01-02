import { Link } from 'react-router';
import { useIdentity } from '../context/useIdentity';

export function AppHeader() {
    const { identity } = useIdentity();

    return (
        <header className="border-b border-slate-200 bg-white">
            <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-4">
                <span className="text-lg font-bold tracking-tight text-accent">
                    DrawCoop
                </span>

                <div className="flex items-center gap-3 text-sm">
                    <span className="truncate max-w-45 font-medium text-slate-700">
                        {identity?.name}
                    </span>
                    <Link
                        to="/welcome"
                        className="rounded-md px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                    >
                        Change nickname
                    </Link>
                </div>
            </div>
        </header>
    );
}
