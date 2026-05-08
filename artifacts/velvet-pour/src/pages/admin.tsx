import { useState } from "react";
import { useLocation } from "wouter";
import { useGetLeads, useDeleteLead, getGetLeadsQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  Mail,
  Building2,
  MessageSquare,
  Trash2,
  Search,
  LogOut,
  RefreshCw,
  Calendar,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

const ADMIN_PASSWORD = "oaksbureau2024";

function LoginGate({ onLogin }: { onLogin: () => void }) {
  const [pass, setPass] = useState("");
  const [error, setError] = useState(false);
  const { toast } = useToast();

  function attempt() {
    if (pass === ADMIN_PASSWORD) {
      onLogin();
    } else {
      setError(true);
      toast({ title: "Incorrect password", variant: "destructive" });
    }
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
            data-testid="button-admin-login"
            className="w-full py-3 bg-gold text-black uppercase tracking-widest text-xs font-semibold hover:bg-white transition-colors"
          >
            Enter Dashboard
          </button>
        </div>
      </motion.div>
    </div>
  );
}

type SortKey = "createdAt" | "name" | "business";

export default function Admin() {
  const [authed, setAuthed] = useState(false);
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState<number | null>(null);
  const [sortKey, setSortKey] = useState<SortKey>("createdAt");
  const [sortAsc, setSortAsc] = useState(false);
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: leads = [], isLoading, refetch, isFetching } = useGetLeads();
  const deleteLead = useDeleteLead();

  if (!authed) return <LoginGate onLogin={() => setAuthed(true)} />;

  function handleDelete(id: number, name: string) {
    if (!confirm(`Remove inquiry from ${name}? This cannot be undone.`)) return;
    deleteLead.mutate(
      { id },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getGetLeadsQueryKey() });
          toast({ title: "Lead removed", className: "bg-[#111] border-gold text-white" });
          if (expanded === id) setExpanded(null);
        },
        onError: () => toast({ title: "Failed to delete lead", variant: "destructive" }),
      }
    );
  }

  function toggleSort(key: SortKey) {
    if (sortKey === key) setSortAsc((a) => !a);
    else { setSortKey(key); setSortAsc(true); }
  }

  const filtered = leads
    .filter((l) => {
      const q = search.toLowerCase();
      return (
        l.name.toLowerCase().includes(q) ||
        l.email.toLowerCase().includes(q) ||
        l.business.toLowerCase().includes(q) ||
        l.message.toLowerCase().includes(q)
      );
    })
    .slice()
    .sort((a, b) => {
      let av: string, bv: string;
      if (sortKey === "createdAt") { av = a.createdAt; bv = b.createdAt; }
      else if (sortKey === "name") { av = a.name; bv = b.name; }
      else { av = a.business; bv = b.business; }
      return sortAsc ? av.localeCompare(bv) : bv.localeCompare(av);
    });

  function SortIcon({ col }: { col: SortKey }) {
    if (sortKey !== col) return null;
    return sortAsc ? <ChevronUp className="w-3 h-3 inline ml-1" /> : <ChevronDown className="w-3 h-3 inline ml-1" />;
  }

  return (
    <div className="min-h-screen bg-[#080808] text-foreground">
      {/* Top bar */}
      <header className="border-b border-white/5 px-6 md:px-10 py-4 flex items-center justify-between sticky top-0 bg-[#080808]/95 backdrop-blur z-10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full border border-gold flex items-center justify-center">
            <span className="text-gold font-serif text-xs font-bold">VP</span>
          </div>
          <span className="text-xs uppercase tracking-widest text-foreground/50">Lead Dashboard</span>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => refetch()}
            data-testid="button-refresh"
            className="text-foreground/40 hover:text-gold transition-colors"
            title="Refresh"
          >
            <RefreshCw className={`w-4 h-4 ${isFetching ? "animate-spin" : ""}`} />
          </button>
          <button
            onClick={() => setLocation("/")}
            data-testid="button-back-site"
            className="text-foreground/40 hover:text-gold transition-colors flex items-center gap-1.5 text-xs uppercase tracking-widest"
          >
            <LogOut className="w-3.5 h-3.5" />
            Exit
          </button>
        </div>
      </header>

      <main className="px-6 md:px-10 py-10 max-w-6xl mx-auto">
        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { label: "Total Inquiries", value: leads.length, icon: <Users className="w-4 h-4" /> },
            { label: "This Month", icon: <Calendar className="w-4 h-4" />, value: leads.filter(l => new Date(l.createdAt) > new Date(Date.now() - 30 * 86400000)).length },
            { label: "Unique Domains", icon: <Mail className="w-4 h-4" />, value: new Set(leads.map(l => l.email.split("@")[1])).size },
            { label: "Businesses", icon: <Building2 className="w-4 h-4" />, value: new Set(leads.map(l => l.business)).size },
          ].map(({ label, value, icon }) => (
            <div key={label} className="bg-[#111] border border-white/5 p-5">
              <div className="flex items-center gap-2 text-gold mb-3">{icon}<span className="text-xs uppercase tracking-widest text-foreground/40">{label}</span></div>
              <p className="text-3xl font-serif text-foreground">{value}</p>
            </div>
          ))}
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/30" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email, business, or message..."
            data-testid="input-search"
            className="w-full bg-[#111] border border-white/5 pl-11 pr-4 py-3 text-sm text-foreground placeholder:text-foreground/30 outline-none focus:border-gold/40 transition-colors"
          />
        </div>

        {/* Table header */}
        <div className="hidden md:grid grid-cols-12 gap-4 px-4 py-2 text-xs uppercase tracking-widest text-foreground/30 border-b border-white/5 mb-1">
          <button onClick={() => toggleSort("name")} className="col-span-2 text-left hover:text-gold transition-colors">
            Name <SortIcon col="name" />
          </button>
          <div className="col-span-3">Email</div>
          <button onClick={() => toggleSort("business")} className="col-span-2 text-left hover:text-gold transition-colors">
            Business <SortIcon col="business" />
          </button>
          <div className="col-span-3">Message</div>
          <button onClick={() => toggleSort("createdAt")} className="col-span-1 text-left hover:text-gold transition-colors">
            Date <SortIcon col="createdAt" />
          </button>
          <div className="col-span-1" />
        </div>

        {/* Leads list */}
        {isLoading ? (
          <div className="text-center py-20 text-foreground/30 text-sm uppercase tracking-widest">Loading leads...</div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 text-foreground/30 text-sm uppercase tracking-widest">
            {search ? "No leads match your search." : "No inquiries yet."}
          </div>
        ) : (
          <AnimatePresence>
            {filtered.map((lead) => {
              const isOpen = expanded === lead.id;
              const date = new Date(lead.createdAt);
              const dateStr = date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
              const timeStr = date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });

              return (
                <motion.div
                  key={lead.id}
                  layout
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="border border-white/5 bg-[#0e0e0e] mb-2 hover:border-gold/20 transition-colors"
                  data-testid={`row-lead-${lead.id}`}
                >
                  {/* Row summary */}
                  <div
                    className="grid grid-cols-12 gap-4 px-4 py-4 cursor-pointer items-center"
                    onClick={() => setExpanded(isOpen ? null : lead.id)}
                  >
                    <div className="col-span-10 md:col-span-2 font-medium text-sm truncate">{lead.name}</div>
                    <div className="hidden md:block col-span-3 text-foreground/50 text-sm truncate">{lead.email}</div>
                    <div className="hidden md:block col-span-2 text-foreground/50 text-sm truncate">{lead.business}</div>
                    <div className="hidden md:block col-span-3 text-foreground/40 text-sm truncate">{lead.message}</div>
                    <div className="hidden md:block col-span-1 text-foreground/30 text-xs">{dateStr}</div>
                    <div className="col-span-2 md:col-span-1 flex items-center justify-end gap-2">
                      <button
                        onClick={(e) => { e.stopPropagation(); handleDelete(lead.id, lead.name); }}
                        data-testid={`button-delete-${lead.id}`}
                        className="text-foreground/20 hover:text-red-400 transition-colors p-1"
                        title="Delete lead"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      {isOpen ? <ChevronUp className="w-4 h-4 text-gold" /> : <ChevronDown className="w-4 h-4 text-foreground/30" />}
                    </div>
                  </div>

                  {/* Expanded detail */}
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden border-t border-white/5"
                      >
                        <div className="px-4 py-5 grid md:grid-cols-2 gap-6">
                          <div className="space-y-4">
                            <div>
                              <p className="text-xs uppercase tracking-widest text-gold mb-1">Full Name</p>
                              <p className="text-sm text-foreground">{lead.name}</p>
                            </div>
                            <div>
                              <p className="text-xs uppercase tracking-widest text-gold mb-1">Email</p>
                              <a href={`mailto:${lead.email}`} className="text-sm text-foreground hover:text-gold transition-colors">
                                {lead.email}
                              </a>
                            </div>
                            <div>
                              <p className="text-xs uppercase tracking-widest text-gold mb-1">Business / Venue</p>
                              <p className="text-sm text-foreground">{lead.business}</p>
                            </div>
                            <div>
                              <p className="text-xs uppercase tracking-widest text-gold mb-1">Submitted</p>
                              <p className="text-sm text-foreground/60">{dateStr} at {timeStr}</p>
                            </div>
                          </div>
                          <div>
                            <p className="text-xs uppercase tracking-widest text-gold mb-2">Message</p>
                            <div className="bg-black/40 border border-white/5 p-4 text-sm text-foreground/80 leading-relaxed whitespace-pre-wrap">
                              {lead.message}
                            </div>
                            <div className="mt-4 flex gap-3">
                              <a
                                href={`mailto:${lead.email}?subject=Re: Your Oaks & Bureau Inquiry`}
                                className="flex items-center gap-2 px-4 py-2 bg-gold text-black text-xs uppercase tracking-widest font-semibold hover:bg-white transition-colors"
                              >
                                <Mail className="w-3.5 h-3.5" />
                                Reply
                              </a>
                              <button
                                onClick={() => handleDelete(lead.id, lead.name)}
                                className="flex items-center gap-2 px-4 py-2 border border-white/10 text-foreground/40 text-xs uppercase tracking-widest hover:border-red-500/40 hover:text-red-400 transition-colors"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                Delete
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </AnimatePresence>
        )}

        {filtered.length > 0 && (
          <p className="text-center text-foreground/20 text-xs uppercase tracking-widest mt-6">
            Showing {filtered.length} of {leads.length} {leads.length === 1 ? "inquiry" : "inquiries"}
          </p>
        )}
      </main>
    </div>
  );
}
