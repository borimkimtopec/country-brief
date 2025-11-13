import Link from "next/link";

const countries = [
  { slug: "nepal", name: "네팔" },
  { slug: "sri-lanka", name: "스리랑카" },
  { slug: "pakistan", name: "파키스탄" },
  { slug: "bangladesh", name: "방글라데시" },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl p-6">
      <h1 className="text-2xl font-bold mb-6">국가 선택</h1>
      <div className="grid gap-4 sm:grid-cols-2">
        {countries.map(c => (
          <Link
            key={c.slug}
            href={`/${c.slug}`}
            className="block rounded-2xl shadow p-5 hover:shadow-lg transition"
          >
            <div className="text-lg">{c.name}</div>
            <div className="text-sm text-gray-500">{c.slug}</div>
          </Link>
        ))}
      </div>
    </main>
  );
}