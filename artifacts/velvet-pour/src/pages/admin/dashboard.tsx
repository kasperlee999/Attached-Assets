import { AdminLayout } from "@/components/admin/layout";
import { 
  useGetLeads, 
  useGetAppointments, 
  useGetBlogPosts, 
  useGetServiceItems 
} from "@workspace/api-client-react";
import { Users, CalendarDays, FileText, Settings, ArrowRight } from "lucide-react";
import { Link } from "wouter";

export default function AdminDashboard() {
  const { data: leads = [], isLoading: loadingLeads } = useGetLeads();
  const { data: appointments = [], isLoading: loadingApts } = useGetAppointments();
  const { data: posts = [], isLoading: loadingPosts } = useGetBlogPosts();
  const { data: services = [], isLoading: loadingServices } = useGetServiceItems();

  const stats = [
    { label: "Total Leads", value: leads.length, icon: Users, loading: loadingLeads },
    { label: "Appointments", value: appointments.length, icon: CalendarDays, loading: loadingApts },
    { label: "Blog Posts", value: posts.length, icon: FileText, loading: loadingPosts },
    { label: "Services", value: services.length, icon: Settings, loading: loadingServices },
  ];

  return (
    <AdminLayout>
      <div className="mb-10">
        <h1 className="text-3xl font-serif text-gold mb-2">Dashboard</h1>
        <p className="text-foreground/50 uppercase tracking-widest text-xs">Overview & Statistics</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {stats.map((stat, i) => (
          <div key={i} className="bg-[#111] border border-white/5 p-6 rounded-sm">
            <div className="flex items-center gap-3 text-gold mb-4">
              <stat.icon className="w-5 h-5" />
              <span className="text-[10px] uppercase tracking-widest text-foreground/50">{stat.label}</span>
            </div>
            {stat.loading ? (
              <div className="h-10 bg-white/5 animate-pulse rounded w-16"></div>
            ) : (
              <p className="text-4xl font-serif text-foreground">{stat.value}</p>
            )}
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Recent Leads */}
        <div className="bg-[#111] border border-white/5 rounded-sm overflow-hidden flex flex-col">
          <div className="p-6 border-b border-white/5 flex items-center justify-between">
            <h2 className="font-serif text-xl text-gold">Recent Leads</h2>
            <Link href="/admin/leads" className="text-xs uppercase tracking-widest text-foreground/50 hover:text-gold flex items-center gap-1">
              View All <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="divide-y divide-white/5 flex-1">
            {loadingLeads ? (
              <div className="p-8 text-center text-foreground/30 text-sm">Loading...</div>
            ) : leads.length === 0 ? (
              <div className="p-8 text-center text-foreground/30 text-sm uppercase tracking-widest">No recent leads</div>
            ) : (
              leads.slice(0, 5).map(lead => (
                <div key={lead.id} className="p-4 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">{lead.name}</p>
                    <p className="text-xs text-foreground/50 mt-1">{lead.business} • {new Date(lead.createdAt).toLocaleDateString()}</p>
                  </div>
                  <a href={`mailto:${lead.email}`} className="text-xs text-gold hover:underline">Reply</a>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent Appointments */}
        <div className="bg-[#111] border border-white/5 rounded-sm overflow-hidden flex flex-col">
          <div className="p-6 border-b border-white/5 flex items-center justify-between">
            <h2 className="font-serif text-xl text-gold">Recent Appointments</h2>
            <Link href="/admin/appointments" className="text-xs uppercase tracking-widest text-foreground/50 hover:text-gold flex items-center gap-1">
              View All <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="divide-y divide-white/5 flex-1">
            {loadingApts ? (
              <div className="p-8 text-center text-foreground/30 text-sm">Loading...</div>
            ) : appointments.length === 0 ? (
              <div className="p-8 text-center text-foreground/30 text-sm uppercase tracking-widest">No recent appointments</div>
            ) : (
              appointments.slice(0, 5).map(apt => (
                <div key={apt.id} className="p-4 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">{apt.name}</p>
                    <p className="text-xs text-foreground/50 mt-1">{apt.service} • {apt.preferredDate ? new Date(apt.preferredDate).toLocaleDateString() : "TBD"}</p>
                  </div>
                  <span className={`text-[10px] uppercase tracking-widest px-2 py-1 rounded-sm border
                    ${apt.status === 'confirmed' ? 'border-green-500/30 text-green-400 bg-green-500/10' : 
                      apt.status === 'cancelled' ? 'border-red-500/30 text-red-400 bg-red-500/10' : 
                      apt.status === 'completed' ? 'border-white/10 text-white/50 bg-white/5' : 
                      'border-gold/30 text-gold bg-gold/10'}`}
                  >
                    {apt.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
