import { getDb } from "./db";
import type { Row } from "./types";

/** Kolom yang boleh diubah per tabel (sama persis dengan server lama). */
export const ADMIN_TABLES: Record<string, string[]> = {
  services: ["title", "description", "icon", "image", "icon_image", "sort_order"],
  projects: ["title", "category", "description", "url", "image", "featured", "sort_order"],
  team: ["name", "role", "bio", "photo", "sort_order"],
  testimonials: [
    "client_name",
    "role",
    "quote",
    "rating",
    "is_draft",
    "sort_order",
    "source",
    "source_url",
    "photo",
    "review_date",
  ],
  clients: ["name", "logo", "sort_order"],
  products: [
    "slug",
    "name",
    "accent",
    "tagline",
    "eyebrow",
    "feature_title",
    "cta_title",
    "cta_lead",
    "wa_message",
    "image",
    "card_description",
    "sort_order",
  ],
  product_features: ["product_id", "title", "description", "sort_order"],
  solutions: [
    "title",
    "subtitle",
    "detail",
    "image",
    "icon",
    "icon_image",
    "link_url",
    "wa_message",
    "sort_order",
    "is_active",
  ],
  solution_images: ["solution_id", "image", "caption", "sort_order"],
};

/** Setting keys yang boleh ditulis lewat /api/admin/settings (sama dengan server lama). */
export const ALLOWED_SETTINGS: string[] = [
  "site_name", "company_name", "tagline", "hero_eyebrow", "hero_title", "hero_subtitle",
  "about", "vision", "mission", "address", "phone", "whatsapp", "email", "instagram", "maps_query", "video_id",
  "hero_image", "about_image", "video_poster", "footer_tagline", "footer_copyright",
  "hero_image_shape", "hero_image_size", "hero_image_fit", "video_size", "about_image_2",
  "home_hero_line1", "home_hero_line2", "home_about_eyebrow", "home_about_title",
  "home_offer_eyebrow", "home_offer_title", "home_feature_eyebrow", "home_feature_title", "home_feature_desc",
  "home_team_eyebrow", "home_team_title", "home_contact_eyebrow", "home_contact_title", "home_contact_lead",
  "layanan_hero_eyebrow", "layanan_hero_title", "layanan_hero_lead",
  "layanan_pillar_eyebrow", "layanan_pillar_title", "layanan_services_eyebrow", "layanan_services_title",
  "layanan_products_eyebrow", "layanan_products_title", "layanan_cta_title", "layanan_cta_lead",
  "portofolio_hero_title", "portofolio_hero_lead",
  "tentang_hero_eyebrow", "tentang_hero_title", "tentang_visi_eyebrow", "tentang_visi_title",
  "tentang_team_eyebrow", "tentang_team_title", "tentang_cta_title", "tentang_cta_lead",
  "kontak_hero_eyebrow", "kontak_hero_title", "kontak_hero_lead", "kontak_info_eyebrow",
  "kontak_map_eyebrow", "kontak_map_title",
  "proyek_cta_title", "proyek_cta_lead", "proyek_others_eyebrow", "proyek_others_title",
];

/** Daftar semua baris untuk admin (tanpa filter publik). */
export function listTable(table: string): Row[] {
  return (getDb().prepare(`SELECT * FROM ${table} ORDER BY sort_order, id`).all() as Row[]).map((r) => ({
    ...r,
  }));
}
