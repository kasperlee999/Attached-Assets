import { useState } from "react";
import { AdminLayout } from "@/components/admin/layout";
import { useGetAppointments, useUpdateAppointment, useDeleteAppointment, getGetAppointmentsQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { Trash2, ChevronDown, ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function AdminAppointments() {
  const { data: appointments = [], isLoading } = useGetAppointments();
  const updateApt = useUpdateAppointment();
  const deleteApt = useDeleteAppointment();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [expanded, setExpanded] = useState<number | null>(null);

  function handleStatusChange(id: number, status: "pending" | "confirmed" | "completed" | "cancelled") {
    updateApt.mutate({ id, data: { status } }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetAppointmentsQueryKey() });
        toast({ title: "Status updated" });
      }
    });
  }

  function handleDelete(id: number, name: string) {
    if (!confirm(`Delete appointment with ${name}?`)) return;
    deleteApt.mutate({ id }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetAppointmentsQueryKey() });
        toast({ title: "Appointment deleted" });
      }
    });
  }

  const sortedApts = [...appointments].sort((a, b) => new Date(b.preferredDate ?? "").getTime() - new Date(a.preferredDate ?? "").getTime());

  return (
    <AdminLayout>
      <div className="mb-10">
        <h1 className="text-3xl font-serif text-gold mb-2">Appointments</h1>
        <p className="text-foreground/50 uppercase tracking-widest text-xs">Consultation Schedule</p>
      </div>

      <div className="bg-[#111] border border-white/5 rounded-sm">
        <div className="hidden md:grid grid-cols-12 gap-4 p-4 border-b border-white/5 text-[10px] uppercase tracking-widest text-foreground/40 font-semibold">
          <div className="col-span-3">Client</div>
          <div className="col-span-2">Service</div>
          <div className="col-span-2">Preferred Date</div>
          <div className="col-span-3">Status</div>
          <div className="col-span-2 text-right">Actions</div>
        </div>

        {isLoading ? (
          <div className="p-10 text-center text-sm text-foreground/30 uppercase tracking-widest">Loading...</div>
        ) : sortedApts.length === 0 ? (
          <div className="p-10 text-center text-sm text-foreground/30 uppercase tracking-widest">No appointments found</div>
        ) : (
          <div className="divide-y divide-white/5">
            {sortedApts.map(apt => {
              const isOpen = expanded === apt.id;
              return (
                <div key={apt.id} className="group">
                  <div 
                    onClick={() => setExpanded(isOpen ? null : apt.id)}
                    className="grid grid-cols-1 md:grid-cols-12 gap-4 p-4 cursor-pointer hover:bg-white/[0.02] transition-colors items-center"
                  >
                    <div className="col-span-3">
                      <p className="font-medium text-sm text-foreground">{apt.name}</p>
                      <p className="text-xs text-foreground/50 truncate mt-0.5">{apt.business}</p>
                    </div>
                    <div className="col-span-2 text-sm text-foreground/70 hidden md:block">
                      {apt.service}
                    </div>
                    <div className="col-span-2 text-sm text-foreground/70 hidden md:block">
                      {apt.preferredDate ? new Date(apt.preferredDate).toLocaleDateString() : "TBD"}
                      <p className="text-xs text-foreground/40 mt-0.5">{apt.preferredTime}</p>
                    </div>
                    <div className="col-span-3 hidden md:flex items-center" onClick={e => e.stopPropagation()}>
                      <select 
                        value={apt.status}
                        onChange={(e) => handleStatusChange(apt.id, e.target.value as any)}
                        className={`text-xs uppercase tracking-widest px-3 py-1.5 rounded-sm outline-none border cursor-pointer
                          ${apt.status === 'confirmed' ? 'border-green-500/30 text-green-400 bg-green-500/10' : 
                            apt.status === 'cancelled' ? 'border-red-500/30 text-red-400 bg-red-500/10' : 
                            apt.status === 'completed' ? 'border-white/10 text-white/50 bg-white/5' : 
                            'border-gold/30 text-gold bg-gold/10'}`}
                      >
                        <option value="pending" className="bg-[#111] text-foreground">Pending</option>
                        <option value="confirmed" className="bg-[#111] text-foreground">Confirmed</option>
                        <option value="completed" className="bg-[#111] text-foreground">Completed</option>
                        <option value="cancelled" className="bg-[#111] text-foreground">Cancelled</option>
                      </select>
                    </div>
                    <div className="col-span-2 flex items-center justify-end gap-3">
                      <button 
                        onClick={(e) => { e.stopPropagation(); handleDelete(apt.id, apt.name); }}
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
                            <h3 className="text-[10px] uppercase tracking-widest text-gold mb-3">Notes & Details</h3>
                            <p className="text-sm text-foreground/80 leading-relaxed whitespace-pre-wrap bg-[#111] p-4 border border-white/5 rounded-sm min-h-[100px]">
                              {apt.notes || "No notes provided."}
                            </p>
                          </div>
                          <div className="space-y-4">
                            <div>
                              <p className="text-[10px] uppercase text-foreground/40">Email</p>
                              <a href={`mailto:${apt.email}`} className="text-sm text-gold hover:underline">{apt.email}</a>
                            </div>
                            <div>
                              <p className="text-[10px] uppercase text-foreground/40">Phone</p>
                              <p className="text-sm">{apt.phone || "Not provided"}</p>
                            </div>
                            <div>
                              <p className="text-[10px] uppercase text-foreground/40">Requested On</p>
                              <p className="text-sm">{apt.createdAt ? new Date(apt.createdAt).toLocaleString() : "—"}</p>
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
