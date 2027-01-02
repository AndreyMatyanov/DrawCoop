import { useIdentity } from '../context/useIdentity';
import { Navigate, Outlet, useLocation } from 'react-router';

export function RequireIdentity() {
    const { identity } = useIdentity();
    const location = useLocation();

    if (!identity) {
        return <Navigate to="/welcome" state={{ from: location }} replace />;
    }

    return <Outlet />;
}
