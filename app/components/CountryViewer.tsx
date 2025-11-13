"use client";

import { useEffect, useState } from "react";
import SectionNav from "./SectionNav";
import SectionPanel from "./SectionPanel";
import type { CountryData, SectionKey } from "@/types/country";

type Props = {
  country: CountryData;
  order: SectionKey[];
};

export default function CountryViewer({ country, order }: Props) {
  // 해시(#overview 등) 우선, 없으면 첫 섹션
  const getInitial = (): SectionKey =>
    (typeof window !== "undefined" && window.location.hash
      ? (window.location.hash.slice(1) as SectionKey)
      : order[0]);

  const [active, setActive] = useState<SectionKey>(getInitial);

  // 브라우저 뒤로가기/해시 변경 대응
  useEffect(() => {
    const onHash = () => {
      const key = window.location.hash.slice(1) as SectionKey;
      if (key && order.includes(key)) setActive(key);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [order]);

  const onSelect = (key: SectionKey) => {
    setActive(key);
    if (typeof window !== "undefined") {
      history.replaceState(null, "", `#${key}`);
    }
  };

  return (
    <main className="mx-auto max-w-6xl p-6 grid gap-6 md:grid-cols-[240px_1fr]">
      <aside>
        <SectionNav
          sections={order.map((k) => ({ key: k, title: country.sections[k].title }))}
          active={active}
          onSelect={onSelect}
        />
      </aside>

      <section className="space-y-10">
        <header>
          <h1 className="text-2xl font-bold">
            {country.nameKo}{" "}
            <span className="text-gray-500 text-base">({country.nameEn})</span>
          </h1>
        </header>

        {/* ✅ 선택된 섹션만 렌더링 */}
        <SectionPanel
          id={active}
          title={country.sections[active].title}
          content={country.sections[active].content}
        />

        {/* 출처: 링크 밑줄 제거(호버 시만 표시) */}
        {country.sources?.length ? (
          <div className="mt-8 rounded-lg border p-4 text-sm [&_a]:!no-underline hover:[&_a]:underline">
            <div className="font-semibold mb-2">출처</div>
            <ul className="list-disc pl-5 space-y-1">
              {country.sources.map((s, i) => (
                <li key={i}>
                  {s.href ? (
                    <a href={s.href} target="_blank" rel="noopener noreferrer">
                      {s.label}
                    </a>
                  ) : (
                    s.label
                  )}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </section>
    </main>
  );
}
