import { Link, useLocation } from "wouter";
import { useAdminAuth } from "@/hooks/use-admin-auth";
import {
  LayoutDashboard,
  Users,
  CalendarDays,
  FileText,
  Layers,
  Image as ImageIcon,
  LogOut,
  Menu,
  X,
  SlidersHorizontal,
} from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/leads", label: "Leads", icon: Users },
  { href: "/admin/appointments", label: "Appointments", icon: CalendarDays },
  { href: "/admin/blog", label: "Blog", icon: FileText },
  { href: "/admin/services", label: "Services", icon: Layers },
  { href: "/admin/portfolio", label: "Portfolio", icon: ImageIcon },
  { href: "/admin/site-settings", label: "Site Content", icon: SlidersHorizontal },
];

export function AdminSidebar() {
  const [location] = useLocation();
  const { logout } = useAdminAuth();
  const [isOpen, setIsOpen] = useState(false);

  const closeSidebar = () => setIsOpen(false);

  const SidebarContent = () => (
    <div className="h-full flex flex-col bg-[#0A0A0A] border-r border-white/5 w-60">
      <div className="p-6 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full border border-gold flex items-center justify-center">
            <span className="text-gold font-serif text-sm font-bold">OB</span>
          </div>
          <div>
            <p className="text-gold uppercase tracking-widest text-[10px] leading-tight">Oaks & Bureau</p>
            <p className="text-foreground/50 text-[10px] uppercase tracking-widest leading-tight">Admin</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 py-6 flex flex-col gap-1 overflow-y-auto">
        {links.map((link) => {
          const isActive = location === link.href || location.startsWith(link.href + "/");
          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeSidebar}
              className={`flex items-center gap-3 px-6 py-3 text-sm transition-colors border-l-2 ${
                isActive
                  ? "border-gold text-gold bg-gold/5"
                  : "border-transparent text-foreground/60 hover:text-foreground hover:bg-white/5"
              }`}
            >
              <link.icon className="w-4 h-4" />
              <span className="uppercase tracking-widest text-[11px] font-semibold">{link.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-6 border-t border-white/5">
        <button
          onClick={logout}
          className="flex items-center gap-3 text-foreground/50 hover:text-red-400 transition-colors w-full"
        >
          <LogOut className="w-4 h-4" />
          <div className="text-left">
            <span className="uppercase tracking-widest text-[10px] block text-foreground">Administrator</span>
            <span className="text-[10px] block">Sign Out</span>
          </div>
        </button>
      </div>
    </div>
  );

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="md:hidden fixed top-4 left-4 z-50 w-10 h-10 bg-[#111] border border-white/10 flex items-center justify-center text-gold rounded-sm"
      >
        <Menu className="w-5 h-5" />
      </button>

      <div className="hidden md:block fixed top-0 left-0 bottom-0 z-40">
        <SidebarContent />
      </div>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeSidebar}
              className="md:hidden fixed inset-0 bg-black/80 z-40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="md:hidden fixed top-0 left-0 bottom-0 z-50 w-60 shadow-2xl"
            >
              <button
                onClick={closeSidebar}
                className="absolute top-4 right-4 z-50 text-foreground/50 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
              <SidebarContent />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
