import { useState } from "react";
import { AdminLayout } from "@/components/admin/layout";
import { 
  useGetPortfolioItems, 
  useCreatePortfolioItem, 
  useUpdatePortfolioItem, 
  useDeletePortfolioItem,
  getGetPortfolioItemsQueryKey 
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { Plus, Edit2, Trash2, Loader2, Image as ImageIcon } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const formSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  imageUrl: z.string().min(1, "Image URL is required"),
  category: z.string().min(1, "Category is required"),
  displayOrder: z.coerce.number().int().default(0),
});

type FormValues = z.infer<typeof formSchema>;

export default function AdminPortfolio() {
  const { data: items = [], isLoading } = useGetPortfolioItems();
  const createItem = useCreatePortfolioItem();
  const updateItem = useUpdatePortfolioItem();
  const deleteItem = useDeletePortfolioItem();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  
  const [isOpen, setIsOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      description: "",
      imageUrl: "",
      category: "Bar Setup",
      displayOrder: 0,
    }
  });

  function openNew() {
    setEditingId(null);
    form.reset({
      title: "",
      description: "",
      imageUrl: "",
      category: "Bar Setup",
      displayOrder: 0,
    });
    setIsOpen(true);
  }

  function openEdit(item: any) {
    setEditingId(item.id);
    form.reset({
      title: item.title,
      description: item.description || "",
      imageUrl: item.imageUrl,
      category: item.category,
      displayOrder: item.displayOrder || 0,
    });
    setIsOpen(true);
  }

  function onSubmit(values: FormValues) {
    if (editingId) {
      updateItem.mutate({ id: editingId, data: values }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getGetPortfolioItemsQueryKey() });
          toast({ title: "Portfolio item updated" });
          setIsOpen(false);
        }
      });
    } else {
      createItem.mutate({ data: values }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getGetPortfolioItemsQueryKey() });
          toast({ title: "Portfolio item created" });
          setIsOpen(false);
        }
      });
    }
  }

  function handleDelete(id: number, title: string) {
    if (!confirm(`Delete portfolio item "${title}"?`)) return;
    deleteItem.mutate({ id }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetPortfolioItemsQueryKey() });
        toast({ title: "Portfolio item deleted" });
      }
    });
  }

  const isPending = createItem.isPending || updateItem.isPending;
  const sortedItems = [...items].sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));

  return (
    <AdminLayout>
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif text-gold mb-2">Portfolio</h1>
          <p className="text-foreground/50 uppercase tracking-widest text-xs">Manage Gallery Items</p>
        </div>
        
        <button 
          onClick={openNew}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-gold text-black text-[10px] uppercase tracking-widest font-bold hover:bg-white transition-colors rounded-sm"
        >
          <Plus className="w-4 h-4" />
          Add Item
        </button>
      </div>

      {isLoading ? (
        <div className="p-10 text-center text-sm text-foreground/30 uppercase tracking-widest bg-[#111] rounded-sm">Loading portfolio...</div>
      ) : sortedItems.length === 0 ? (
        <div className="p-10 text-center text-sm text-foreground/30 uppercase tracking-widest bg-[#111] rounded-sm">No portfolio items configured.</div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedItems.map(item => (
            <div key={item.id} className="bg-[#111] border border-white/5 rounded-sm overflow-hidden group">
              <div className="aspect-video relative bg-[#0A0A0A] border-b border-white/5">
                {item.imageUrl ? (
                  <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-foreground/20">
                    <ImageIcon className="w-8 h-8" />
                  </div>
                )}
                <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => openEdit(item)} className="bg-black/60 p-2 rounded-sm border border-white/10 hover:border-gold hover:text-gold transition-colors backdrop-blur-sm">
                    <Edit2 className="w-3 h-3" />
                  </button>
                  <button onClick={() => handleDelete(item.id, item.title)} className="bg-black/60 p-2 rounded-sm border border-white/10 hover:border-red-400 hover:text-red-400 transition-colors backdrop-blur-sm">
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </div>
              <div className="p-5">
                <p className="text-gold text-[10px] tracking-widest uppercase mb-2">{item.category}</p>
                <h3 className="font-serif text-lg text-foreground mb-2 truncate">{item.title}</h3>
                <p className="text-xs text-foreground/50 line-clamp-2">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="bg-[#111] border-white/10 text-foreground max-w-2xl rounded-sm">
          <DialogHeader>
            <DialogTitle className="font-serif text-2xl text-gold">
              {editingId ? "Edit Portfolio Item" : "Add Portfolio Item"}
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
                  name="category"
                  render={({ field }) => (
                    <FormItem className="col-span-2 md:col-span-1">
                      <FormLabel className="text-[10px] uppercase tracking-widest text-foreground/50">Category</FormLabel>
                      <FormControl>
                        <select 
                          {...field} 
                          className="flex h-10 w-full rounded-sm border border-white/10 bg-[#0A0A0A] px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50"
                        >
                          <option value="Bar Setup">Bar Setup</option>
                          <option value="Menu Design">Menu Design</option>
                          <option value="Staff Training">Staff Training</option>
                          <option value="Branding">Branding</option>
                        </select>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="imageUrl"
                  render={({ field }) => (
                    <FormItem className="col-span-2">
                      <FormLabel className="text-[10px] uppercase tracking-widest text-foreground/50">Image URL</FormLabel>
                      <FormControl><Input placeholder="/images/portfolio-1.jpg" className="bg-[#0A0A0A] border-white/10 rounded-sm" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem className="col-span-2">
                      <FormLabel className="text-[10px] uppercase tracking-widest text-foreground/50">Description (Optional)</FormLabel>
                      <FormControl><Textarea className="bg-[#0A0A0A] border-white/10 rounded-sm min-h-[80px]" {...field} /></FormControl>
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
                  {editingId ? "Save Changes" : "Create Item"}
                </button>
              </div>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}
