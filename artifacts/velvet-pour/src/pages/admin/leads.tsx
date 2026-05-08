import { useState } from "react";
import { AdminLayout } from "@/components/admin/layout";
import { useGetLeads, useDeleteLead, getGetLeadsQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { Search, Trash2, ChevronDown, ChevronUp, Mail } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function AdminLeads() {
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState<number | null>(null);
  
  const { data: leads = [], isLoading } = useGetLeads();
  const deleteLead = useDeleteLead();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const filtered = leads.filter(l => {
    const q = search.toLowerCase();
    return l.name.toLowerCase().includes(q) || 
           l.email.toLowerCase().includes(q) || 
           l.business.toLowerCase().includes(q) || 
           l.message.toLowerCase().includes(q);
  }).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  function handleDelete(id: number, name: string) {
    if (!confirm(`Delete inquiry from ${name}?`)) return;
    deleteLead.mutate({ id }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetLeadsQueryKey() });
        toast({ title: "Lead deleted" });
      },
      onError: () => toast({ title: "Failed to delete", variant: "destructive" })
    });
  }

  return (
    <AdminLayout>
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif text-gold mb-2">Leads</h1>
          <p className="text-foreground/50 uppercase tracking-widest text-xs">Manage Inquiries</p>
        </div>
        
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/30" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search leads..."
            className="w-full bg-[#111] border border-white/5 pl-10 pr-4 py-2.5 text-sm outline-none focus:border-gold/50 transition-colors rounded-sm"
          />
        </div>
      </div>

      <div className="bg-[#111] border border-white/5 rounded-sm">
        <div className="hidden md:grid grid-cols-12 gap-4 p-4 border-b border-white/5 text-[10px] uppercase tracking-widest text-foreground/40 font-semibold">
          <div className="col-span-3">Name / Email</div>
          <div className="col-span-3">Business</div>
          <div className="col-span-3">Message Snippet</div>
          <div className="col-span-2">Date</div>
          <div className="col-span-1 text-right">Actions</div>
        </div>

        {isLoading ? (
          <div className="p-10 text-center text-sm text-foreground/30 uppercase tracking-widest">Loading...</div>
        ) : filtered.length === 0 ? (
          <div className="p-10 text-center text-sm text-foreground/30 uppercase tracking-widest">No leads found</div>
        ) : (
          <div className="divide-y divide-white/5">
            {filtered.map(lead => {
              const isOpen = expanded === lead.id;
              return (
                <div key={lead.id} className="group">
                  <div 
                    onClick={() => setExpanded(isOpen ? null : lead.id)}
                    className="grid grid-cols-1 md:grid-cols-12 gap-4 p-4 cursor-pointer hover:bg-white/[0.02] transition-colors items-center"
                  >
                    <div className="col-span-3">
                      <p className="font-medium text-sm text-foreground">{lead.name}</p>
                      <p className="text-xs text-foreground/50 truncate mt-0.5">{lead.email}</p>
                    </div>
                    <div className="col-span-3 text-sm text-foreground/70 hidden md:block truncate">
                      {lead.business}
                    </div>
                    <div className="col-span-3 text-sm text-foreground/40 hidden md:block truncate">
                      {lead.message}
                    </div>
                    <div className="col-span-2 text-xs text-foreground/50 hidden md:block">
                      {new Date(lead.createdAt).toLocaleDateString()}
                    </div>
                    <div className="col-span-1 flex items-center justify-end gap-3">
                      <button 
                        onClick={(e) => { e.stopPropagation(); handleDelete(lead.id, lead.name); }}
                        className="text-foreground/20 hover:text-red-400 transition-colors p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      {isOpen ? <ChevronUp className="w-4 h-4 text-gold" /> : <ChevronDown className="w-4 h-4 text-foreground/30" />}
                    </div>
                  </div>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden bg-[#0A0A0A] border-y border-white/5"
                      >
                        <div className="p-6 grid md:grid-cols-2 gap-8">
                          <div>
                            <h3 className="text-[10px] uppercase tracking-widest text-gold mb-3">Full Message</h3>
                            <p className="text-sm text-foreground/80 leading-relaxed whitespace-pre-wrap bg-[#111] p-4 border border-white/5 rounded-sm">
                              {lead.message}
                            </p>
                          </div>
                          <div>
                            <h3 className="text-[10px] uppercase tracking-widest text-gold mb-3">Details</h3>
                            <div className="space-y-4">
                              <div>
                                <p className="text-[10px] uppercase text-foreground/40">Phone</p>
                                <p className="text-sm">{lead.phone || "Not provided"}</p>
                              </div>
                              <div>
                                <p className="text-[10px] uppercase text-foreground/40">Date Received</p>
                                <p className="text-sm">{new Date(lead.createdAt).toLocaleString()}</p>
                              </div>
                              <div className="pt-4">
                                <a 
                                  href={`mailto:${lead.email}`}
                                  className="inline-flex items-center gap-2 px-4 py-2 bg-gold text-black text-[10px] uppercase tracking-widest font-bold hover:bg-white transition-colors rounded-sm"
                                >
                                  <Mail className="w-3.5 h-3.5" />
                                  Reply to {lead.name}
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
