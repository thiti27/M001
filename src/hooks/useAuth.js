import { useCallback, useState } from "react";

const KEY = "marayat-auth-v1";
const USERNAME = "admin";
const PASSWORD = "12345!";

export function useAuth() {
  const [authed, setAuthed] = useState(() => localStorage.getItem(KEY) === "1");

  const login = useCallback((username, password) => {
    if (username === USERNAME && password === PASSWORD) {
      localStorage.setItem(KEY, "1");
      setAuthed(true);
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(KEY);
    setAuthed(false);
  }, []);

  return { authed, login, logout };
}
