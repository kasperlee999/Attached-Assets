import { useState, useRef } from "react";
import { AdminLayout } from "@/components/admin/layout";
import {
  useGetSiteSettings,
  useUpdateSiteSettings,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { getGetSiteSettingsQueryKey } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Upload, Check, Globe, Image as ImageIcon, MessageSquare, Users, MapPin, Share2, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

type SectionId = "hero" | "about" | "stats" | "contact" | "social" | "seo" | "branding";

const SECTIONS: { id: SectionId; label: string; icon: React.ElementType }[] = [
  { id: "hero", label: "Hero", icon: Globe },
  { id: "about", label: "About", icon: Users },
  { id: "stats", label: "Stats Bar", icon: Check },
  { id: "contact", label: "Contact Info", icon: MessageSquare },
  { id: "social", label: "Social & WhatsApp", icon: Share2 },
  { id: "seo", label: "SEO & Meta", icon: Search },
  { id: "branding", label: "Branding", icon: ImageIcon },
];

function FieldRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-1 gap-1.5">
      <Label className="text-xs uppercase tracking-widest text-foreground/50">{label}</Label>
      {children}
    </div>
  );
}

function inputCls() {
  return "bg-[#111] border-white/10 focus-visible:ring-gold focus-visible:border-gold rounded-none text-sm";
}

function ImageUploadField({
  label,
  fieldKey,
  value,
  onChange,
}: {
  label: string;
  fieldKey: string;
  value: string;
  onChange: (key: string, val: string) => void;
}) {
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const res = await fetch("/api/storage/uploads/request-url", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("ob_admin_token") ?? ""}`,
        },
        body: JSON.stringify({ name: file.name, size: file.size, contentType: file.type }),
      });
      if (!res.ok) throw new Error("Failed to get upload URL");
      const { uploadURL, objectPath } = await res.json();
      const uploadRes = await fetch(uploadURL, {
        method: "PUT",
        headers: { "Content-Type": file.type },
        body: file,
      });
      if (!uploadRes.ok) throw new Error("Upload failed");
      onChange(fieldKey, objectPath);
      toast({ title: "Image uploaded", className: "bg-[#111] border-gold text-white" });
    } catch (err) {
      toast({ title: "Upload failed", variant: "destructive" });
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  const preview = value
    ? value.startsWith("/objects/")
      ? `/api/storage/objects${value}`
      : value
    : null;

  return (
    <div className="grid grid-cols-1 gap-1.5">
      <Label className="text-xs uppercase tracking-widest text-foreground/50">{label}</Label>
      <div className="flex gap-3 items-start">
        <div className="flex-1">
          <Input
            value={value}
            onChange={(e) => onChange(fieldKey, e.target.value)}
            placeholder="/images/example.png"
            className={inputCls()}
          />
          <p className="text-[10px] text-foreground/40 mt-1">Enter a path or upload an image</p>
        </div>
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          disabled={uploading}
          className="shrink-0 px-3 py-2 border border-white/10 text-foreground/60 hover:text-gold hover:border-gold transition-colors text-xs flex items-center gap-2"
        >
          {uploading ? <Loader2 className="w-3 h-3 animate-spin" /> : <Upload className="w-3 h-3" />}
          {uploading ? "Uploading…" : "Upload"}
        </button>
        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />
      </div>
      {preview && (
        <div className="mt-2 border border-white/10 p-2 inline-block">
          <img src={preview} alt="Preview" className="h-32 object-cover object-center" />
        </div>
      )}
    </div>
  );
}

export default function AdminSiteSettings() {
  const queryClient = useQueryClient();
  const { data: remoteSettings, isLoading } = useGetSiteSettings();
  const updateSettings = useUpdateSiteSettings();
  const { toast } = useToast();

  const [activeSection, setActiveSection] = useState<SectionId>("hero");
  const [local, setLocal] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  const merged: Record<string, string> = { ...(remoteSettings ?? {}), ...local };

  function set(key: string, val: string) {
    setLocal((prev) => ({ ...prev, [key]: val }));
  }

  async function save() {
    setSaving(true);
    try {
      await updateSettings.mutateAsync({ data: local });
      queryClient.invalidateQueries({ queryKey: getGetSiteSettingsQueryKey() });
      setLocal({});
      toast({ title: "Settings saved", description: "Your changes are now live on the website.", className: "bg-[#111] border-gold text-white" });
    } catch {
      toast({ title: "Save failed", variant: "destructive" });
    } finally {
      setSaving(false);
    }
  }

  const hasChanges = Object.keys(local).length > 0;

  return (
    <AdminLayout>
      <div className="mb-8 flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="font-serif text-3xl mb-1">Site Content</h1>
          <p className="text-foreground/50 text-sm">Edit text, images, and metadata shown on the public website.</p>
        </div>
        <div className="flex items-center gap-3">
          {hasChanges && (
            <span className="text-xs text-gold uppercase tracking-widest">Unsaved changes</span>
          )}
          <button
            onClick={save}
            disabled={saving || !hasChanges}
            className="px-6 py-2.5 bg-gold text-black text-xs uppercase tracking-widest font-semibold hover:bg-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {saving ? <Loader2 className="w-3 h-3 animate-spin" /> : <Check className="w-3 h-3" />}
            Save Changes
          </button>
        </div>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center h-64 text-foreground/40">
          <Loader2 className="w-6 h-6 animate-spin mr-2" /> Loading settings…
        </div>
      ) : (
        <div className="flex gap-6 flex-col lg:flex-row">
          {/* Section nav */}
          <nav className="lg:w-48 shrink-0 flex flex-row lg:flex-col gap-1 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
            {SECTIONS.map((s) => (
              <button
                key={s.id}
                onClick={() => setActiveSection(s.id)}
                className={`flex items-center gap-2.5 px-4 py-2.5 text-left text-[11px] uppercase tracking-widest font-semibold transition-colors border-l-2 whitespace-nowrap ${
                  activeSection === s.id
                    ? "border-gold text-gold bg-gold/5"
                    : "border-transparent text-foreground/50 hover:text-foreground hover:bg-white/5"
                }`}
              >
                <s.icon className="w-3.5 h-3.5 shrink-0" />
                {s.label}
              </button>
            ))}
          </nav>

          {/* Form panel */}
          <div className="flex-1 bg-[#0D0D0D] border border-white/5 p-8 space-y-8">
            {activeSection === "hero" && (
              <>
                <SectionHeader title="Hero Section" description="The large banner at the top of your homepage." />
                <FieldRow label="Eyebrow Tagline">
                  <Input value={merged.hero_tagline ?? ""} onChange={(e) => set("hero_tagline", e.target.value)} className={inputCls()} placeholder="Elite Beverage Consulting" />
                </FieldRow>
                <FieldRow label="Heading (first line)">
                  <Input value={merged.hero_heading ?? ""} onChange={(e) => set("hero_heading", e.target.value)} className={inputCls()} placeholder="Where Every Drink" />
                </FieldRow>
                <FieldRow label="Heading Italic / Gold (second line)">
                  <Input value={merged.hero_heading_italic ?? ""} onChange={(e) => set("hero_heading_italic", e.target.value)} className={inputCls()} placeholder="Tells a Story." />
                </FieldRow>
                <FieldRow label="Subheading / Body Text">
                  <Textarea rows={3} value={merged.hero_subheading ?? ""} onChange={(e) => set("hero_subheading", e.target.value)} className={inputCls()} />
                </FieldRow>
                <FieldRow label="Primary CTA Button">
                  <Input value={merged.hero_cta_primary ?? ""} onChange={(e) => set("hero_cta_primary", e.target.value)} className={inputCls()} />
                </FieldRow>
                <FieldRow label="Secondary CTA Button">
                  <Input value={merged.hero_cta_secondary ?? ""} onChange={(e) => set("hero_cta_secondary", e.target.value)} className={inputCls()} />
                </FieldRow>
                <ImageUploadField label="Background Image" fieldKey="hero_image" value={merged.hero_image ?? ""} onChange={set} />
              </>
            )}

            {activeSection === "about" && (
              <>
                <SectionHeader title="About Section" description="The philosophy / story section with portrait image." />
                <FieldRow label="Eyebrow Tagline">
                  <Input value={merged.about_tagline ?? ""} onChange={(e) => set("about_tagline", e.target.value)} className={inputCls()} />
                </FieldRow>
                <FieldRow label="Heading">
                  <Input value={merged.about_heading ?? ""} onChange={(e) => set("about_heading", e.target.value)} className={inputCls()} />
                </FieldRow>
                <FieldRow label="Body Paragraph 1">
                  <Textarea rows={4} value={merged.about_body_1 ?? ""} onChange={(e) => set("about_body_1", e.target.value)} className={inputCls()} />
                </FieldRow>
                <FieldRow label="Body Paragraph 2">
                  <Textarea rows={4} value={merged.about_body_2 ?? ""} onChange={(e) => set("about_body_2", e.target.value)} className={inputCls()} />
                </FieldRow>
                <FieldRow label="Pull Quote (displayed in italics)">
                  <Textarea rows={3} value={merged.about_quote ?? ""} onChange={(e) => set("about_quote", e.target.value)} className={inputCls()} />
                </FieldRow>
                <FieldRow label="Signature / Byline">
                  <Input value={merged.about_signature ?? ""} onChange={(e) => set("about_signature", e.target.value)} className={inputCls()} />
                </FieldRow>
                <ImageUploadField label="Portrait / About Image" fieldKey="about_image" value={merged.about_image ?? ""} onChange={set} />
              </>
            )}

            {activeSection === "stats" && (
              <>
                <SectionHeader title="Stats Bar" description="Four numbers displayed between the hero and services." />
                {[1, 2, 3, 4].map((n) => (
                  <div key={n} className="grid grid-cols-2 gap-4">
                    <FieldRow label={`Stat ${n} — Value`}>
                      <Input value={merged[`stat_${n}_value`] ?? ""} onChange={(e) => set(`stat_${n}_value`, e.target.value)} className={inputCls()} placeholder="45+" />
                    </FieldRow>
                    <FieldRow label={`Stat ${n} — Label`}>
                      <Input value={merged[`stat_${n}_label`] ?? ""} onChange={(e) => set(`stat_${n}_label`, e.target.value)} className={inputCls()} placeholder="Luxury Clients" />
                    </FieldRow>
                  </div>
                ))}
              </>
            )}

            {activeSection === "contact" && (
              <>
                <SectionHeader title="Contact Info" description="Details shown in the contact section and footer." />
                <FieldRow label="Email Address">
                  <Input type="email" value={merged.contact_email ?? ""} onChange={(e) => set("contact_email", e.target.value)} className={inputCls()} />
                </FieldRow>
                <FieldRow label="Phone Number">
                  <Input value={merged.contact_phone ?? ""} onChange={(e) => set("contact_phone", e.target.value)} className={inputCls()} />
                </FieldRow>
                <FieldRow label="Address / Location Line">
                  <Input value={merged.contact_address ?? ""} onChange={(e) => set("contact_address", e.target.value)} className={inputCls()} />
                </FieldRow>
                <FieldRow label="Contact Section Tagline">
                  <Textarea rows={3} value={merged.contact_tagline ?? ""} onChange={(e) => set("contact_tagline", e.target.value)} className={inputCls()} />
                </FieldRow>
                <FieldRow label="Footer Tagline (below brand name)">
                  <Input value={merged.footer_tagline ?? ""} onChange={(e) => set("footer_tagline", e.target.value)} className={inputCls()} placeholder="Consulting" />
                </FieldRow>
                <FieldRow label="Footer Copyright Name">
                  <Input value={merged.footer_copyright ?? ""} onChange={(e) => set("footer_copyright", e.target.value)} className={inputCls()} />
                </FieldRow>
              </>
            )}

            {activeSection === "social" && (
              <>
                <SectionHeader title="Social & WhatsApp" description="Social profile links and the WhatsApp floating button." />
                <FieldRow label="WhatsApp Number (digits only, with country code)">
                  <Input value={merged.whatsapp_number ?? ""} onChange={(e) => set("whatsapp_number", e.target.value)} className={inputCls()} placeholder="12125550199" />
                  <p className="text-[10px] text-foreground/40">E.g. 12125550199 for +1 (212) 555-0199</p>
                </FieldRow>
                <FieldRow label="Instagram URL">
                  <Input value={merged.instagram_url ?? ""} onChange={(e) => set("instagram_url", e.target.value)} className={inputCls()} placeholder="https://instagram.com/yourhandle" />
                </FieldRow>
                <FieldRow label="LinkedIn URL">
                  <Input value={merged.linkedin_url ?? ""} onChange={(e) => set("linkedin_url", e.target.value)} className={inputCls()} placeholder="https://linkedin.com/company/..." />
                </FieldRow>
                <FieldRow label="Facebook URL">
                  <Input value={merged.facebook_url ?? ""} onChange={(e) => set("facebook_url", e.target.value)} className={inputCls()} placeholder="https://facebook.com/..." />
                </FieldRow>
              </>
            )}

            {activeSection === "seo" && (
              <>
                <SectionHeader title="SEO & Meta" description="Page title and description used by search engines." />
                <FieldRow label="Page Title">
                  <Input value={merged.seo_title ?? ""} onChange={(e) => set("seo_title", e.target.value)} className={inputCls()} />
                  <p className="text-[10px] text-foreground/40">{(merged.seo_title ?? "").length} / 60 characters recommended</p>
                </FieldRow>
                <FieldRow label="Meta Description">
                  <Textarea rows={3} value={merged.seo_description ?? ""} onChange={(e) => set("seo_description", e.target.value)} className={inputCls()} />
                  <p className="text-[10px] text-foreground/40">{(merged.seo_description ?? "").length} / 160 characters recommended</p>
                </FieldRow>
                <FieldRow label="Keywords (comma-separated)">
                  <Input value={merged.seo_keywords ?? ""} onChange={(e) => set("seo_keywords", e.target.value)} className={inputCls()} />
                </FieldRow>
              </>
            )}

            {activeSection === "branding" && (
              <>
                <SectionHeader title="Branding" description="Site name, tagline, and logo images." />
                <FieldRow label="Site Name">
                  <Input value={merged.site_name ?? ""} onChange={(e) => set("site_name", e.target.value)} className={inputCls()} />
                </FieldRow>
                <FieldRow label="Site Tagline">
                  <Input value={merged.site_tagline ?? ""} onChange={(e) => set("site_tagline", e.target.value)} className={inputCls()} />
                </FieldRow>
                <ImageUploadField label="Logo Image (replaces OB monogram)" fieldKey="logo_url" value={merged.logo_url ?? ""} onChange={set} />
                <ImageUploadField label="Favicon" fieldKey="favicon_url" value={merged.favicon_url ?? ""} onChange={set} />
              </>
            )}
          </div>
        </div>
      )}
    </AdminLayout>
  );
}

function SectionHeader({ title, description }: { title: string; description: string }) {
  return (
    <div className="border-b border-white/5 pb-6">
      <h2 className="font-serif text-xl mb-1">{title}</h2>
      <p className="text-foreground/40 text-sm">{description}</p>
    </div>
  );
}
