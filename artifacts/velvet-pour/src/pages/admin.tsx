import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useAdminLogin } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import { useAdminAuth } from "@/hooks/use-admin-auth";

export default function Admin() {
  const [pass, setPass] = useState("");
  const [error, setError] = useState(false);
  const { toast } = useToast();
  const loginMutation = useAdminLogin();
  const { isAuthed, login } = useAdminAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (isAuthed) {
      setLocation("/admin/dashboard");
    }
  }, [isAuthed, setLocation]);

  if (isAuthed) return null;

  function attempt() {
    if (!pass) return;
    loginMutation.mutate({ data: { password: pass } }, {
      onSuccess: (data) => {
        login(data.token);
      },
      onError: () => {
        setError(true);
        toast({ title: "Incorrect password", variant: "destructive" });
      }
    });
  }

  return (
    <div className="min-h-screen bg-[#080808] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm"
      >
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 rounded-full border border-gold flex items-center justify-center">
            <span className="text-gold font-serif text-sm font-bold">OB</span>
          </div>
          <div>
            <p className="text-gold uppercase tracking-widest text-xs">Oaks & Bureau</p>
            <p className="text-foreground/50 text-xs uppercase tracking-widest">Admin Portal</p>
          </div>
        </div>

        <h1 className="text-3xl font-serif text-foreground mb-2">Sign In</h1>
        <p className="text-foreground/40 text-sm mb-8">Enter your admin password to continue.</p>

        <div className="space-y-4">
          <input
            type="password"
            value={pass}
            onChange={(e) => { setPass(e.target.value); setError(false); }}
            onKeyDown={(e) => e.key === "Enter" && attempt()}
            placeholder="Admin password"
            data-testid="input-admin-password"
            className={`w-full bg-black/60 border px-4 py-3 text-sm text-foreground placeholder:text-foreground/30 outline-none focus:border-gold transition-colors ${error ? "border-red-500" : "border-white/10"}`}
          />
          <button
            onClick={attempt}
            disabled={loginMutation.isPending}
            data-testid="button-admin-login"
            className="w-full py-3 bg-gold text-black uppercase tracking-widest text-xs font-semibold hover:bg-white transition-colors disabled:opacity-50"
          >
            {loginMutation.isPending ? "Authenticating..." : "Enter Dashboard"}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
