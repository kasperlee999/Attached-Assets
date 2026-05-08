import { useState, useEffect } from "react";
import { useSearch, useLocation } from "wouter";
import { AdminLayout } from "@/components/admin/layout";
import { 
  useGetBlogPost, 
  useCreateBlogPost, 
  useUpdateBlogPost, 
  getGetBlogPostsQueryKey, 
  getGetBlogPostQueryKey 
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, Save, Loader2 } from "lucide-react";
import { Link } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const formSchema = z.object({
  title: z.string().min(1, "Title is required"),
  slug: z.string().min(1, "Slug is required"),
  category: z.string().min(1, "Category is required"),
  excerpt: z.string().min(1, "Excerpt is required"),
  content: z.string().min(1, "Content is required"),
  imageUrl: z.string().min(1, "Image URL is required"),
  published: z.boolean().default(false),
  displayOrder: z.coerce.number().int().default(0),
});

type FormValues = z.infer<typeof formSchema>;

export default function AdminBlogEditor() {
  const search = useSearch();
  const params = new URLSearchParams(search);
  const isNew = params.get("new") === "true";
  const id = Number(params.get("id"));
  const [, setLocation] = useLocation();

  const { data: post, isLoading: loadingPost } = useGetBlogPost(id, { 
    query: { enabled: !!id && !isNew, queryKey: getGetBlogPostQueryKey(id) } 
  });
  
  const createPost = useCreateBlogPost();
  const updatePost = useUpdateBlogPost();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      slug: "",
      category: "Insights",
      excerpt: "",
      content: "",
      imageUrl: "",
      published: false,
      displayOrder: 0,
    }
  });

  useEffect(() => {
    if (post && !isNew) {
      form.reset({
        title: post.title,
        slug: post.slug,
        category: post.category,
        excerpt: post.excerpt || "",
        content: post.content,
        imageUrl: post.imageUrl || "",
        published: post.published || false,
        displayOrder: post.displayOrder || 0,
      });
    }
  }, [post, isNew, form]);

  const watchTitle = form.watch("title");
  useEffect(() => {
    if (isNew && !form.formState.dirtyFields.slug && watchTitle) {
      form.setValue("slug", watchTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''));
    }
  }, [watchTitle, isNew, form]);

  function onSubmit(values: FormValues) {
    if (isNew) {
      createPost.mutate({ data: values }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getGetBlogPostsQueryKey() });
          toast({ title: "Post created successfully" });
          setLocation("/admin/blog");
        },
        onError: () => toast({ title: "Failed to create post", variant: "destructive" })
      });
    } else {
      updatePost.mutate({ id, data: values }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getGetBlogPostsQueryKey() });
          queryClient.invalidateQueries({ queryKey: getGetBlogPostQueryKey(id) });
          toast({ title: "Post updated successfully" });
          setLocation("/admin/blog");
        },
        onError: () => toast({ title: "Failed to update post", variant: "destructive" })
      });
    }
  }

  if (!isNew && loadingPost) {
    return (
      <AdminLayout>
        <div className="p-10 text-center text-sm text-foreground/30 uppercase tracking-widest">Loading post...</div>
      </AdminLayout>
    );
  }

  const isPending = createPost.isPending || updatePost.isPending;

  return (
    <AdminLayout>
      <div className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/admin/blog" className="w-10 h-10 border border-white/10 flex items-center justify-center text-foreground/50 hover:text-gold hover:border-gold/50 transition-all rounded-sm">
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-3xl font-serif text-gold mb-1">{isNew ? "New Post" : "Edit Post"}</h1>
            <p className="text-foreground/50 uppercase tracking-widest text-[10px]">Journal Entry</p>
          </div>
        </div>
      </div>

      <div className="bg-[#111] border border-white/5 p-6 md:p-10 rounded-sm">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-[10px] uppercase tracking-widest text-foreground/50">Title</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter post title" className="bg-[#0A0A0A] border-white/10 rounded-sm focus-visible:ring-gold/50" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="slug"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-[10px] uppercase tracking-widest text-foreground/50">Slug</FormLabel>
                    <FormControl>
                      <Input placeholder="url-friendly-slug" className="bg-[#0A0A0A] border-white/10 rounded-sm focus-visible:ring-gold/50" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-[10px] uppercase tracking-widest text-foreground/50">Category</FormLabel>
                    <FormControl>
                      <select 
                        {...field} 
                        className="flex h-10 w-full rounded-sm border border-white/10 bg-[#0A0A0A] px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <option value="Insights">Insights</option>
                        <option value="Trends">Trends</option>
                        <option value="Recipes">Recipes</option>
                        <option value="Operations">Operations</option>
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
                  <FormItem>
                    <FormLabel className="text-[10px] uppercase tracking-widest text-foreground/50">Hero Image URL</FormLabel>
                    <FormControl>
                      <Input placeholder="/images/blog-1.jpg" className="bg-[#0A0A0A] border-white/10 rounded-sm focus-visible:ring-gold/50" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="excerpt"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-[10px] uppercase tracking-widest text-foreground/50">Excerpt</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Brief summary for the blog index..." 
                      className="bg-[#0A0A0A] border-white/10 rounded-sm focus-visible:ring-gold/50 min-h-[80px]" 
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="content"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-[10px] uppercase tracking-widest text-foreground/50">Content (Markdown/Text)</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Write your post content here..." 
                      className="bg-[#0A0A0A] border-white/10 rounded-sm focus-visible:ring-gold/50 min-h-[400px] font-mono text-sm" 
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid md:grid-cols-2 gap-8 border-t border-white/5 pt-8">
              <FormField
                control={form.control}
                name="displayOrder"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-[10px] uppercase tracking-widest text-foreground/50">Display Order</FormLabel>
                    <FormControl>
                      <Input type="number" className="bg-[#0A0A0A] border-white/10 rounded-sm focus-visible:ring-gold/50" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="published"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-sm border border-white/10 p-4 bg-[#0A0A0A]">
                    <FormControl>
                      <input
                        type="checkbox"
                        checked={field.value}
                        onChange={field.onChange}
                        className="w-4 h-4 rounded-sm border-white/20 bg-transparent text-gold focus:ring-gold/50"
                      />
                    </FormControl>
                    <div className="space-y-1 leading-none">
                      <FormLabel className="text-sm font-medium">
                        Publish Post
                      </FormLabel>
                      <p className="text-[10px] uppercase tracking-widest text-foreground/50">
                        Make this post visible on the public site
                      </p>
                    </div>
                  </FormItem>
                )}
              />
            </div>

            <div className="flex justify-end gap-4 border-t border-white/5 pt-8">
              <Link 
                href="/admin/blog"
                className="px-6 py-2.5 border border-white/10 text-foreground/60 text-[10px] uppercase tracking-widest font-bold hover:bg-white/5 transition-colors rounded-sm"
              >
                Cancel
              </Link>
              <button
                type="submit"
                disabled={isPending}
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-gold text-black text-[10px] uppercase tracking-widest font-bold hover:bg-white transition-colors rounded-sm disabled:opacity-50"
              >
                {isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                {isNew ? "Create Post" : "Save Changes"}
              </button>
            </div>
          </form>
        </Form>
      </div>
    </AdminLayout>
  );
}
