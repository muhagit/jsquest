import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import Home from "./pages/Home";
import EditorPage from "./pages/EditorPage";
import Materials from "./pages/Materials";
import MaterialDetail from "./pages/MaterialDetail";

import ProtectedRoute from "./components/ProtectedRoute"; // Import yang baru dibuat
import Dashboard from "./pages/Dashboard";

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<LandingPage />} />

                {/* Rute yang Dilindungi */}
                <Route
                    path="/home"
                    element={
                        <ProtectedRoute>
                            <Home />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/materi"
                    element={
                        <ProtectedRoute>
                            <Materials />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/materi/:slug"
                    element={
                        <ProtectedRoute>
                            <MaterialDetail />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/editor/:id"
                    element={
                        <ProtectedRoute>
                            <EditorPage />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />
            </Routes>
        </Router>
    );
}

export default App;
