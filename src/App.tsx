import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router/internal/react-server-client";
import "./App.css";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";
import { lazy, Suspense } from "react";
import RegisterForm from "./components/RegisterForm";
// import LoginPage from "./pages/LoginPage";
// import DashboardPage from "./pages/DashboardPage";
const LoginPage = lazy(() => import("./pages/LoginPage"));
const DashboardPage = lazy(() => import("./pages/DashboardPage"));

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Suspense fallback={<p>Cargando página...</p>}>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route element={<ProtectedRoute />}>
              <Route path="/tasks" element={<DashboardPage />} />
            </Route>
            <Route path="/register" element={<RegisterForm />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
