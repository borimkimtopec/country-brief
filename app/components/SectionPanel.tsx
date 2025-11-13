"use client";

import { marked } from "marked";

// SectionPanel.tsx 중 일부

/** PDF/복붙 과정에서 섞인 장식 태그 제거 + ~~…~~ 는 틸드를 보이도록 이스케이프 */
function scrubDecorations(src: string) {
  let s = src
    // 취소선 문법은 이스케이프해서 틸드가 그대로 보이게
    .replace(/~~(.*?)~~/g, "\\~\\~$1\\~\\~")
    // 밑줄/취소선 태그 제거(내용 보존)
    .replace(/<\/?(u|s|strike|del|ins)\b[^>]*>/gi, "");

  // ✅ 숫자 범위의 ~ 를 항상 보이는 기호로 교체: 11~2  -> 11∼2
  // (띄어쓰기 유무 모두 허용)
  s = s.replace(/(\d)\s*~\s*(\d)/g, (_m, a: string, b: string) => `${a}\u223C${b}`);

  return s;
}

export default function SectionPanel({
  id,
  title,
  content,
}: {
  id: string;
  title: string;
  content: string;
}) {
  const clean = scrubDecorations(content || "");
  const html = marked.parse(clean);

  return (
    <div id={id} className="scroll-mt-24">
      <h2 className="text-xl font-semibold mb-3">{title}</h2>

      {/* ✅ 링크/취소선/밑줄 전부 차단, 호버 시 링크만 밑줄 */}
      <article
        className="
          prose max-w-none
          prose-a:no-underline hover:prose-a:underline
          [&_u]:no-underline [&_ins]:no-underline
          [&_s]:no-underline [&_strike]:no-underline [&_del]:no-underline
        "
        style={{ textDecoration: "none" }}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}
