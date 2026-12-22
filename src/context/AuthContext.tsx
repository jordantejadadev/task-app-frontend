import { createContext, useContext, useState, useEffect } from "react";
import type { ReactNode } from "react";
import { getAccessToken, clearTokens } from "../services/tokenService";
import { performLogout } from "../services/authService";
import { AUTH_SESSION_EXPIRED } from "../services/authEvents";

interface AuthContextType {
  isAuthenticated: boolean;
  login: () => void;
  logout: () => Promise<void>;
}

interface AuthProviderProps {
  children: ReactNode;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: AuthProviderProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => !!getAccessToken(),
  );

  useEffect(() => {
    const handleSessionExpired = () => {
      setIsAuthenticated(false);
    };

    window.addEventListener(AUTH_SESSION_EXPIRED, handleSessionExpired);

    return () => {
      window.removeEventListener(AUTH_SESSION_EXPIRED, handleSessionExpired);
    };
  }, []);

  const login = () => {
    setIsAuthenticated(true);
  };

  const logout = async () => {
    try {
      await performLogout();
    } finally {
      clearTokens();
      setIsAuthenticated(false);
    }
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe utilizarse dentro de AuthProvider");
  }
  return context;
}
