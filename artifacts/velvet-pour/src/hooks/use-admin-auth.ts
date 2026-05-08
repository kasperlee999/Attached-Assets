import { useState, useCallback } from "react";
import { useLocation } from "wouter";

export function useAdminAuth() {
  const [, setLocation] = useLocation();
  const [isAuthed, setIsAuthed] = useState(() => !!localStorage.getItem("ob_admin_token"));

  const login = useCallback((token: string) => {
    localStorage.setItem("ob_admin_token", token);
    setIsAuthed(true);
    setLocation("/admin/dashboard");
  }, [setLocation]);

  const logout = useCallback(() => {
    localStorage.removeItem("ob_admin_token");
    setIsAuthed(false);
    setLocation("/admin");
  }, [setLocation]);

  return { isAuthed, login, logout };
}
