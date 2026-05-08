import { useState } from "react";
import { AdminLayout } from "@/components/admin/layout";
import { 
  useGetServiceItems, 
  useCreateServiceItem, 
  useUpdateServiceItem, 
  useDeleteServiceItem,
  getGetServiceItemsQueryKey 
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { Plus, Edit2, Trash2, CheckCircle2, XCircle, Loader2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const formSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  icon: z.string().min(1, "Icon is required"),
  price: z.string().min(1, "Price is required"),
  displayOrder: z.coerce.number().int().default(0),
  active: z.boolean().default(true),
});

type FormValues = z.infer<typeof formSchema>;

export default function AdminServices() {
  const { data: services = [], isLoading } = useGetServiceItems();
  const createService = useCreateServiceItem();
  const updateService = useUpdateServiceItem();
  const deleteService = useDeleteServiceItem();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  
  const [isOpen, setIsOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      description: "",
      icon: "GlassWater",
      price: "",
      displayOrder: 0,
      active: true,
    }
  });

  function openNew() {
    setEditingId(null);
    form.reset({
      title: "",
      description: "",
      icon: "GlassWater",
      price: "",
      displayOrder: 0,
      active: true,
    });
    setIsOpen(true);
  }

  function openEdit(service: any) {
    setEditingId(service.id);
    form.reset({
      title: service.title,
      description: service.description,
      icon: service.icon,
      price: service.price || "",
      displayOrder: service.displayOrder || 0,
      active: service.active ?? true,
    });
    setIsOpen(true);
  }

  function onSubmit(values: FormValues) {
    if (editingId) {
      updateService.mutate({ id: editingId, data: values }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getGetServiceItemsQueryKey() });
          toast({ title: "Service updated" });
          setIsOpen(false);
        }
      });
    } else {
      createService.mutate({ data: values }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getGetServiceItemsQueryKey() });
          toast({ title: "Service created" });
          setIsOpen(false);
        }
      });
    }
  }

  function handleDelete(id: number, title: string) {
    if (!confirm(`Delete service "${title}"?`)) return;
    deleteService.mutate({ id }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetServiceItemsQueryKey() });
        toast({ title: "Service deleted" });
      }
    });
  }

  const isPending = createService.isPending || updateService.isPending;
  const sortedServices = [...services].sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));

  return (
    <AdminLayout>
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif text-gold mb-2">Services</h1>
          <p className="text-foreground/50 uppercase tracking-widest text-xs">Manage Consulting Offerings</p>
        </div>
        
        <button 
          onClick={openNew}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-gold text-black text-[10px] uppercase tracking-widest font-bold hover:bg-white transition-colors rounded-sm"
        >
          <Plus className="w-4 h-4" />
          Add Service
        </button>
      </div>

      {isLoading ? (
        <div className="p-10 text-center text-sm text-foreground/30 uppercase tracking-widest bg-[#111] rounded-sm">Loading services...</div>
      ) : sortedServices.length === 0 ? (
        <div className="p-10 text-center text-sm text-foreground/30 uppercase tracking-widest bg-[#111] rounded-sm">No services configured.</div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedServices.map(service => (
            <div key={service.id} className="bg-[#111] border border-white/5 rounded-sm p-6 flex flex-col hover:border-gold/30 transition-colors">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-serif text-xl text-foreground mb-1">{service.title}</h3>
                  <p className="text-gold text-xs tracking-widest uppercase">{service.price}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => openEdit(service)} className="text-foreground/40 hover:text-gold transition-colors p-1">
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button onClick={() => handleDelete(service.id, service.title)} className="text-foreground/20 hover:text-red-400 transition-colors p-1">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <p className="text-sm text-foreground/60 leading-relaxed mb-6 flex-1">
                {service.description}
              </p>
              <div className="flex items-center justify-between pt-4 border-t border-white/5 text-[10px] uppercase tracking-widest">
                <span className="text-foreground/40">Order: {service.displayOrder || 0}</span>
                {service.active ? (
                  <span className="text-green-400 flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> Active</span>
                ) : (
                  <span className="text-red-400 flex items-center gap-1"><XCircle className="w-3 h-3" /> Inactive</span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="bg-[#111] border-white/10 text-foreground max-w-2xl rounded-sm">
          <DialogHeader>
            <DialogTitle className="font-serif text-2xl text-gold">
              {editingId ? "Edit Service" : "Add Service"}
            </DialogTitle>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 mt-4">
              <div className="grid grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem className="col-span-2 md:col-span-1">
                      <FormLabel className="text-[10px] uppercase tracking-widest text-foreground/50">Title</FormLabel>
                      <FormControl><Input className="bg-[#0A0A0A] border-white/10 rounded-sm" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="price"
                  render={({ field }) => (
                    <FormItem className="col-span-2 md:col-span-1">
                      <FormLabel className="text-[10px] uppercase tracking-widest text-foreground/50">Price Label</FormLabel>
                      <FormControl><Input placeholder="e.g. Starting at $5k" className="bg-[#0A0A0A] border-white/10 rounded-sm" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="icon"
                  render={({ field }) => (
                    <FormItem className="col-span-2 md:col-span-1">
                      <FormLabel className="text-[10px] uppercase tracking-widest text-foreground/50">Icon Name (Lucide)</FormLabel>
                      <FormControl><Input className="bg-[#0A0A0A] border-white/10 rounded-sm" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="displayOrder"
                  render={({ field }) => (
                    <FormItem className="col-span-2 md:col-span-1">
                      <FormLabel className="text-[10px] uppercase tracking-widest text-foreground/50">Display Order</FormLabel>
                      <FormControl><Input type="number" className="bg-[#0A0A0A] border-white/10 rounded-sm" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem className="col-span-2">
                      <FormLabel className="text-[10px] uppercase tracking-widest text-foreground/50">Description</FormLabel>
                      <FormControl><Textarea className="bg-[#0A0A0A] border-white/10 rounded-sm min-h-[100px]" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="active"
                  render={({ field }) => (
                    <FormItem className="col-span-2 flex flex-row items-center space-x-3 space-y-0">
                      <FormControl>
                        <input
                          type="checkbox"
                          checked={field.value}
                          onChange={field.onChange}
                          className="w-4 h-4 rounded-sm border-white/20 bg-transparent text-gold focus:ring-gold/50"
                        />
                      </FormControl>
                      <FormLabel className="text-sm font-medium">Service is Active</FormLabel>
                    </FormItem>
                  )}
                />
              </div>
              <div className="flex justify-end gap-4 pt-4 border-t border-white/5">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="px-6 py-2.5 border border-white/10 text-foreground/60 text-[10px] uppercase tracking-widest font-bold hover:bg-white/5 transition-colors rounded-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isPending}
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-gold text-black text-[10px] uppercase tracking-widest font-bold hover:bg-white transition-colors rounded-sm disabled:opacity-50"
                >
                  {isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                  {editingId ? "Save Changes" : "Create Service"}
                </button>
              </div>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}
