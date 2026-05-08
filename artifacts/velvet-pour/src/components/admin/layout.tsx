import { ReactNode } from "react";
import { AdminSidebar } from "./sidebar";
import { useAdminAuth } from "@/hooks/use-admin-auth";
import { useLocation } from "wouter";
import { useEffect } from "react";

export function AdminLayout({ children }: { children: ReactNode }) {
  const { isAuthed } = useAdminAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!isAuthed) {
      setLocation("/admin");
    }
  }, [isAuthed, setLocation]);

  if (!isAuthed) return null;

  return (
    <div className="min-h-screen bg-[#080808] text-foreground flex">
      <AdminSidebar />
      <main className="flex-1 md:ml-60 flex flex-col min-h-screen overflow-x-hidden">
        <div className="p-6 md:p-10 w-full max-w-7xl mx-auto flex-1">
          {children}
        </div>
      </main>
    </div>
  );
}
