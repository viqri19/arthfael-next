export type Row = Record<string, any>;

export interface Content {
  settings: Record<string, string>;
  services: Row[];
  projects: Row[];
  team: Row[];
  testimonials: Row[];
  clients: Row[];
  products: Row[];
  product_features: Row[];
  solutions: Row[];
  solution_images: Row[];
}
