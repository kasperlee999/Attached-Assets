import { useGetSiteSettings } from "@workspace/api-client-react";

export type SiteSettings = Record<string, string>;

const DEFAULTS: SiteSettings = {
  site_name: "Oaks & Bureau",
  site_tagline: "Consulting",
  logo_url: "",
  favicon_url: "",
  hero_tagline: "Elite Beverage Consulting",
  hero_heading: "Where Every Drink",
  hero_heading_italic: "Tells a Story.",
  hero_subheading:
    "We transform ordinary bars, hotels, and restaurants into unforgettable luxury experiences. World-class menu engineering, staff training, and operations for serious hospitality operators.",
  hero_image: "/images/bar-interior.png",
  hero_cta_primary: "Elevate Your Program",
  hero_cta_secondary: "View Case Studies",
  about_tagline: "Philosophy",
  about_heading: "Mastery in Every Detail.",
  about_body_1:
    "Founded by industry veterans who have opened and operated some of the world's most acclaimed bars, Oaks & Bureau was born from a singular obsession: the pursuit of the perfect guest experience.",
  about_body_2:
    "We believe that true luxury in hospitality is invisible. It's the ergonomic bar layout that allows a bartender to serve 200 guests without breaking a sweat. It's the precision in costing that turns a beautiful menu into a highly profitable business engine.",
  about_quote:
    "We don't consult from a desk. We build from behind the bar. Our hands have shaken the drinks, our eyes have seen the rush, and our systems are forged in the fire of real service.",
  about_image: "/images/consultant.png",
  about_signature: "The Oaks & Bureau Team",
  stat_1_value: "12+",
  stat_1_label: "Industry Awards",
  stat_2_value: "45+",
  stat_2_label: "Luxury Clients",
  stat_3_value: "150+",
  stat_3_label: "Signature Menus",
  stat_4_value: "15 Yrs",
  stat_4_label: "Global Experience",
  contact_email: "inquiries@oaksbureau.com",
  contact_phone: "+1 (212) 555-0199",
  contact_address: "New York · London · Global",
  contact_tagline: "Ready to elevate your beverage program? Send us a message to schedule a complimentary consultation. We take on a limited number of clients per quarter to ensure uncompromising quality.",
  whatsapp_number: "1234567890",
  instagram_url: "",
  linkedin_url: "",
  facebook_url: "",
  footer_tagline: "Consulting",
  footer_copyright: "Oaks & Bureau Consulting",
  seo_title: "Oaks & Bureau | Luxury Beverage Consulting",
  seo_description:
    "World-class beverage consulting for luxury hotels, bars, and restaurants.",
  seo_keywords: "beverage consulting, bar consulting, luxury hospitality",
};

export function useSiteSettings() {
  const { data, isLoading } = useGetSiteSettings();
  const settings: SiteSettings = { ...DEFAULTS, ...(data ?? {}) };

  function get(key: string): string {
    return settings[key] ?? DEFAULTS[key] ?? "";
  }

  return { settings, get, isLoading };
}
