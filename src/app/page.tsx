import Link from "next/link";
import { CardDueLine, DueLine } from "@/components/DueCount.tsx";
import { CERTS, certSlug } from "@/data/certs.ts";
import { QUESTIONS } from "@/data/questions/index.ts";

const MODES: { name: string; desc: string; href?: string }[] = [
  { name: "Luyện tập", desc: "Kiểm tra ngay sau mỗi câu, xem giải thích từng đáp án.", href: "/practice/ccao-f" },
  { name: "Thi thử", desc: "Có đồng hồ, chỉ xem đáp án khi nộp bài, kết quả theo domain.", href: "/exam/ccao-f" },
  { name: "Ôn câu sai", desc: "Câu sai và bỏ trống, lặp lại ngắt quãng sau 1, 3, 7 ngày.", href: "/review/ccao-f" },
  { name: "Theo domain", desc: "Luyện riêng từng nhóm kiến thức: chọn domain ở màn Luyện tập.", href: "/practice/ccao-f" },
  { name: "Bài học", desc: "Bài ngắn theo domain: ý chính, ví dụ, bẫy hay gặp, nhớ nhanh, kèm câu luyện tập.", href: "/lessons/ccao-f" },
  { name: "Thuật ngữ", desc: "Bảng thuật ngữ Anh – Việt có ví dụ, tìm kiếm, lọc theo domain.", href: "/glossary/ccao-f" },
  { name: "Flashcard", desc: "Lật thẻ thuật ngữ, tự chấm Nhớ / Chưa nhớ, lặp lại ngắt quãng.", href: "/flashcards/ccao-f" },
  { name: "Thống kê", desc: "Tỷ lệ đúng theo domain, kiểu bẫy hay mắc, mức sẵn sàng đi thi.", href: "/stats/ccao-f" },
];

export default function Home() {
  return (
    <div className="home">
      <section className="hero">
        <h1>Ôn thi chứng chỉ Claude, song ngữ Anh – Việt</h1>
        <p>
          Đề tiếng Anh kèm bản dịch, gạch chân từ khoá tín hiệu, giải thích vì sao đúng và vì sao sai cho từng đáp
          án.
        </p>
      </section>

      <section>
        <h2>Chọn chứng chỉ để luyện tập</h2>
        <ul className="cert-grid">
          {CERTS.map((c) => {
            const inner = (
              <>
                <span className={`badge badge-${c.level.toLowerCase()}`} aria-hidden>
                  {c.code.split("-")[0].slice(2)}
                  <small>{c.tier === "Professional" ? "P" : "F"}</small>
                </span>
                <span className="picker-text">
                  <strong>{c.code}</strong>
                  <span>{c.name}</span>
                </span>
                {c.status === "soon" ? (
                  <span className="soon-tag">Sắp có</span>
                ) : (
                  <span className="picker-count">{QUESTIONS[c.code].length} câu</span>
                )}
              </>
            );
            return (
              <li key={c.code}>
                {c.status === "soon" ? (
                  <div className="cert-card is-soon" aria-disabled>
                    {inner}
                  </div>
                ) : (
                  <Link href={`/practice/${certSlug(c.code)}`} className="cert-card">
                    {inner}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <section>
        <h2>Chế độ học</h2>
        <ul className="mode-grid">
          {MODES.map((m) => (
            <li key={m.name}>
              {m.href ? (
                <Link href={m.href} className="mode-card is-link">
                  <strong>{m.name}</strong>
                  <span>{m.desc}</span>
                  {m.href.startsWith("/review") ? <em><DueLine /></em> : m.href.startsWith("/flashcards") ? <em><CardDueLine /></em> : <em>CCAO-F →</em>}
                </Link>
              ) : (
                <div className="mode-card is-soon">
                  <strong>{m.name}</strong>
                  <span>{m.desc}</span>
                  <em>Sắp có</em>
                </div>
              )}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
