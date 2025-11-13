// app/[country]/page.tsx
import { getCountry } from "../lib/getCountry";
import type { CountrySlug, SectionKey } from "@/types/country";
import CountryViewer from "../components/CountryViewer";

const SECTION_ORDER: SectionKey[] = [
  "overview",
  "procurement",
  "permits",
  "tax_customs",
  "design",
  "construction",
  "supervision_cm",
  "local_life",
  "building_code",
  "materials_prices",
];

export default async function CountryPage({
  params,
}: {
  // ✅ Next 16: params는 Promise로 전달됨
  params: Promise<{ country: CountrySlug }>;
}) {
  const { country: slug } = await params;         // ✅ 먼저 풀어주기
  const country = await getCountry(slug);
  if (!country) return <div className="p-6">데이터가 없습니다.</div>;

  return <CountryViewer country={country} order={SECTION_ORDER} />;
}
