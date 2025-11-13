"use client";
import Link from "next/link";

export default function SectionNav({
  sections,
  active,
  onSelect,
}: {
  sections: { key: string; title: string }[];
  active?: string;
  onSelect?: (key: any) => void;
}) {
  return (
    <nav className="sticky top-6 flex flex-col gap-1">
      {sections.map((s) => {
        const isActive = active === s.key;
        return (
          <Link
            key={s.key}
            href={`#${s.key}`}
            onClick={(e) => {
              if (onSelect) {
                e.preventDefault();      // 페이지 점프 대신 상태로 제어
                onSelect(s.key as any);
              }
            }}
            className={`rounded-lg px-3 py-2 text-sm ${
              isActive ? "bg-gray-900 text-white" : "hover:bg-gray-100"
            }`}
          >
            {s.title}
          </Link>
        );
      })}
    </nav>
  );
}
