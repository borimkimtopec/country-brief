export type SectionKey =
  | "overview"
  | "procurement"
  | "permits"
  | "tax_customs"
  | "design"
  | "construction"
  | "supervision_cm"
  | "local_life"
  | "building_code"
  | "materials_prices";

export type CountrySlug = "nepal" | "sri-lanka" | "pakistan" | "bangladesh";

export interface CountrySection {
  title: string;
  content: string;
}

export interface CountryData {
  slug: CountrySlug;
  nameKo: string;
  nameEn: string;
  sections: Record<SectionKey, CountrySection>;
  sources?: { label: string; href?: string }[];
}