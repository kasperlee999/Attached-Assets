import { motion } from "framer-motion";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useToast } from "@/hooks/use-toast";
import { useSubmitContact } from "@workspace/api-client-react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useSiteSettings } from "@/hooks/use-site-settings";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  business: z.string().min(2, "Business name is required."),
  message: z.string().min(10, "Please tell us a bit more about your needs."),
});

export function Contact() {
  const { toast } = useToast();
  const submitContact = useSubmitContact();
  const { get } = useSiteSettings();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      business: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    submitContact.mutate(
      { data: values },
      {
        onSuccess: () => {
          toast({
            title: "Thank you.",
            description: "We'll be in touch within 24 hours.",
            className: "bg-[#111] border-gold text-white",
          });
          form.reset();
        },
        onError: () => {
          toast({
            title: "Something went wrong.",
            description: "Please try again or email us directly.",
            variant: "destructive",
          });
        },
      }
    );
  }

  return (
    <section id="contact" className="py-24 relative bg-[#050505]">
      <div className="container mx-auto px-6 md:px-12 max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-gold uppercase tracking-[0.3em] text-sm mb-4">Connect</p>
            <h2 className="text-4xl md:text-5xl font-serif mb-6">Book a Discovery Call</h2>
            <p className="text-foreground/70 font-light mb-12">
              {get("contact_tagline")}
            </p>

            <div className="space-y-6">
              {(get("contact_email") || get("contact_phone")) && (
                <div>
                  <h4 className="text-sm uppercase tracking-widest text-gold mb-2">Direct</h4>
                  {get("contact_email") && (
                    <p className="text-foreground/80">{get("contact_email")}</p>
                  )}
                  {get("contact_phone") && (
                    <p className="text-foreground/80">{get("contact_phone")}</p>
                  )}
                </div>
              )}
              {get("contact_address") && (
                <div>
                  <h4 className="text-sm uppercase tracking-widest text-gold mb-2">Location</h4>
                  <p className="text-foreground/80">{get("contact_address")}</p>
                </div>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[#111] p-8 border border-white/5"
          >
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs uppercase tracking-widest text-foreground/60">Full Name</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="John Doe"
                          data-testid="input-name"
                          {...field}
                          className="bg-black/50 border-white/10 focus-visible:ring-gold focus-visible:border-gold rounded-none"
                        />
                      </FormControl>
                      <FormMessage className="text-red-400 text-xs" />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs uppercase tracking-widest text-foreground/60">Email Address</FormLabel>
                        <FormControl>
                          <Input
                            type="email"
                            placeholder="john@example.com"
                            data-testid="input-email"
                            {...field}
                            className="bg-black/50 border-white/10 focus-visible:ring-gold focus-visible:border-gold rounded-none"
                          />
                        </FormControl>
                        <FormMessage className="text-red-400 text-xs" />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="business"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs uppercase tracking-widest text-foreground/60">Business / Venue</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="The Grand Hotel"
                            data-testid="input-business"
                            {...field}
                            className="bg-black/50 border-white/10 focus-visible:ring-gold focus-visible:border-gold rounded-none"
                          />
                        </FormControl>
                        <FormMessage className="text-red-400 text-xs" />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs uppercase tracking-widest text-foreground/60">How can we help?</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Tell us about your project..."
                          data-testid="textarea-message"
                          className="min-h-[120px] bg-black/50 border-white/10 focus-visible:ring-gold focus-visible:border-gold rounded-none resize-none"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="text-red-400 text-xs" />
                    </FormItem>
                  )}
                />

                <button
                  type="submit"
                  data-testid="button-submit"
                  disabled={submitContact.isPending}
                  className="w-full py-4 bg-gold text-black uppercase tracking-widest text-sm font-semibold hover:bg-white transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {submitContact.isPending ? "Sending..." : "Submit Inquiry"}
                </button>
              </form>
            </Form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
