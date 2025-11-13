import { CountryData, CountrySlug } from "@/types/country";

export async function getCountry(slug: CountrySlug): Promise<CountryData | null> {
  try {
    const data = await import(`../data/${slug}.json`);
    return data.default as CountryData;
  } catch {
    return null;
  }
}