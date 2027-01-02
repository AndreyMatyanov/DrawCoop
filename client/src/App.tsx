import './App.css';
import '@excalidraw/excalidraw/index.css';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import { BoardsPage } from './pages/BoardsPage';
import { IdentityProvider } from './context/IdentityProvider';
import { WelcomePage } from './pages/WelcomePage';
import { BoardPage } from './pages/BoardPage';

function App() {
    return (
        <IdentityProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/welcome" element={<WelcomePage />} />
                    <Route
                        path="/"
                        element={<Navigate to="/boards" replace />}
                    />
                    <Route path="/boards" element={<BoardsPage />} />
                    <Route path="boards/:boardId" element={<BoardPage />} />
                    <Route
                        path="*"
                        element={<Navigate to="/boards" replace />}
                    />
                </Routes>
            </BrowserRouter>
        </IdentityProvider>
    );
}

export default App;
