import { AdminLayout } from "@/components/admin/layout";
import { useGetBlogPosts, useDeleteBlogPost, getGetBlogPostsQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";
import { Plus, Edit2, Trash2, CheckCircle2, Clock } from "lucide-react";

export default function AdminBlog() {
  const { data: posts = [], isLoading } = useGetBlogPosts();
  const deletePost = useDeleteBlogPost();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  function handleDelete(id: number, title: string) {
    if (!confirm(`Delete blog post "${title}"?`)) return;
    deletePost.mutate({ id }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetBlogPostsQueryKey() });
        toast({ title: "Post deleted successfully" });
      },
      onError: () => toast({ title: "Failed to delete post", variant: "destructive" })
    });
  }

  const sortedPosts = [...posts].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return (
    <AdminLayout>
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif text-gold mb-2">Journal & Insights</h1>
          <p className="text-foreground/50 uppercase tracking-widest text-xs">Manage Blog Posts</p>
        </div>
        
        <Link 
          href="/admin/blog/editor?new=true"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-gold text-black text-[10px] uppercase tracking-widest font-bold hover:bg-white transition-colors rounded-sm"
        >
          <Plus className="w-4 h-4" />
          New Post
        </Link>
      </div>

      <div className="bg-[#111] border border-white/5 rounded-sm">
        <div className="hidden md:grid grid-cols-12 gap-4 p-4 border-b border-white/5 text-[10px] uppercase tracking-widest text-foreground/40 font-semibold">
          <div className="col-span-5">Title / Category</div>
          <div className="col-span-2">Status</div>
          <div className="col-span-3">Published Date</div>
          <div className="col-span-2 text-right">Actions</div>
        </div>

        {isLoading ? (
          <div className="p-10 text-center text-sm text-foreground/30 uppercase tracking-widest">Loading...</div>
        ) : sortedPosts.length === 0 ? (
          <div className="p-10 text-center text-sm text-foreground/30 uppercase tracking-widest">No posts found. Create your first post!</div>
        ) : (
          <div className="divide-y divide-white/5">
            {sortedPosts.map(post => (
              <div key={post.id} className="grid grid-cols-1 md:grid-cols-12 gap-4 p-4 items-center hover:bg-white/[0.02] transition-colors group">
                <div className="col-span-5">
                  <p className="font-medium text-sm text-foreground">{post.title}</p>
                  <p className="text-xs text-foreground/50 mt-0.5">{post.category}</p>
                </div>
                <div className="col-span-2">
                  {post.published ? (
                    <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest px-2 py-1 rounded-sm border border-green-500/30 text-green-400 bg-green-500/10">
                      <CheckCircle2 className="w-3 h-3" /> Published
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest px-2 py-1 rounded-sm border border-white/10 text-foreground/50 bg-white/5">
                      <Clock className="w-3 h-3" /> Draft
                    </span>
                  )}
                </div>
                <div className="col-span-3 text-xs text-foreground/50 hidden md:block">
                  {new Date(post.createdAt).toLocaleDateString("en-US", { year: 'numeric', month: 'long', day: 'numeric' })}
                </div>
                <div className="col-span-2 flex items-center justify-end gap-3">
                  <Link 
                    href={`/admin/blog/editor?id=${post.id}`}
                    className="text-foreground/40 hover:text-gold transition-colors p-1"
                  >
                    <Edit2 className="w-4 h-4" />
                  </Link>
                  <button 
                    onClick={() => handleDelete(post.id, post.title)}
                    className="text-foreground/20 hover:text-red-400 transition-colors p-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
