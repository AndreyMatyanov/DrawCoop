import './App.css';
import '@excalidraw/excalidraw/index.css';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import { BoardsPage } from './pages/BoardsPage';
import { IdentityProvider } from './context/IdentityProvider';
import { WelcomePage } from './pages/WelcomePage';
import { BoardPage } from './pages/BoardPage';
import { RequireIdentity } from './components/RequireIdentity';
import { ROUTES } from './constants/routes';

function App() {
    return (
        <IdentityProvider>
            <BrowserRouter>
                <Routes>
                    <Route path={ROUTES.welcome} element={<WelcomePage />} />
                    <Route element={<RequireIdentity />}>
                        <Route
                            path={ROUTES.root}
                            element={<Navigate to={ROUTES.boards} replace />}
                        />
                        <Route path={ROUTES.boards} element={<BoardsPage />} />
                        <Route
                            path={ROUTES.boardPattern}
                            element={<BoardPage />}
                        />
                    </Route>
                    <Route
                        path="*"
                        element={<Navigate to={ROUTES.boards} replace />}
                    />
                </Routes>
            </BrowserRouter>
        </IdentityProvider>
    );
}

export default App;
