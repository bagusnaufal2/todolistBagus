import { createContext, useEffect, useMemo, useState } from "react";
import { authApi } from "../api/authApi";
import { getApiErrorMessage, TOKEN_KEY } from "../api/http";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isBootstrapping, setIsBootstrapping] = useState(true);

  useEffect(() => {
    const initialize = async () => {
      const token = localStorage.getItem(TOKEN_KEY);
      if (!token) {
        setIsBootstrapping(false);
        return;
      }

      try {
        const profile = await authApi.me();
        setUser(profile);
      } catch {
        localStorage.removeItem(TOKEN_KEY);
        setUser(null);
      } finally {
        setIsBootstrapping(false);
      }
    };

    initialize();
  }, []);

  const login = async (payload) => {
    const data = await authApi.login(payload);
    localStorage.setItem(TOKEN_KEY, data.accessToken);
    setUser(data.user);
    return data;
  };

  const register = async (payload) => {
    const data = await authApi.register(payload);
    localStorage.setItem(TOKEN_KEY, data.accessToken);
    setUser(data.user);
    return data;
  };

  const logout = async () => {
    try {
      await authApi.logout();
    } catch (error) {
      // Token mungkin sudah expired. Tetap lanjut clear session lokal.
      console.warn(getApiErrorMessage(error));
    } finally {
      localStorage.removeItem(TOKEN_KEY);
      setUser(null);
    }
  };

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isBootstrapping,
      login,
      register,
      logout,
    }),
    [user, isBootstrapping]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export { AuthContext };
