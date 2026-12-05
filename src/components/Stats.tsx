"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { ExamRecord } from "@/lib/exam.ts";
import { EXAM_PRESETS } from "@/lib/exam.ts";
import { readJSON } from "@/lib/kv.ts";
import { useNow } from "@/lib/storage.ts";
import { STAGES, backfillFromAttempts, getItems, onReviewChange, type ReviewItem } from "@/lib/review.ts";
import { MIN_DOMAIN_ANSWERS, RECENT_EXAMS, computeStats, type AttemptLike, type Stats as StatsData } from "@/lib/stats.ts";
import { TRAP_TAGS, type Cert, type QuestionMeta } from "@/lib/types.ts";
import { filterBySet } from "@/data/questionSets.ts";
import { LoginNudge } from "./LoginNudge.tsx";
import { SetNote, SetPicker, setName, useQuestionSet } from "./SetPicker.tsx";

const pct = (x: number) => `${Math.round(x * 100)}%`;
const fmtDate = (t: number) => new Date(t).toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit" });

export function Stats({ cert, questions }: { cert: Cert; questions: QuestionMeta[] }) {
  const slug = cert.code.toLowerCase();
  const [data, setData] = useState<{ attempts: AttemptLike[]; exams: ExamRecord[]; review: ReviewItem[] } | null>(null);

  useEffect(() => {
    const load = () => {
      const attempts = readJSON<AttemptLike[]>("attempts", []);
      backfillFromAttempts(attempts);
      setData({ attempts, exams: readJSON<ExamRecord[]>("exam:history", []), review: getItems(slug + "-") });
    };
    load();
    return onReviewChange(load);
  }, [slug]);

  // Bộ đề (dùng chung với Luyện tập, Thi thử, Ôn câu sai): thống kê chỉ tính các câu và lần thi của bộ đang chọn.
  const [qset, setQset] = useQuestionSet();
  const pool = useMemo(() => filterBySet(questions, qset), [questions, qset]);
  const s = useMemo(() => {
    if (!data) return null;
    const ids = new Set(pool.map((q) => q.id));
    const exams = qset === "all" ? data.exams : data.exams.filter((e) => e.set === qset);
    return computeStats(cert, pool, data.attempts, exams, data.review.filter((r) => ids.has(r.qid)));
  }, [data, cert, pool, qset]);
  if (!s) return <p className="empty">Đang tải…</p>;

  const setBar = (
    <>
      <div className="toolbar">
        <SetPicker questions={questions} value={qset} onChange={setQset} />
      </div>
      <SetNote value={qset} />
      <LoginNudge />
    </>
  );

  if (!s.hasData) {
    return (
      <div className="stats">
        <h1>Thống kê {cert.code}</h1>
        {setBar}
        <section className="empty-state">
          <strong>Chưa có dữ liệu để thống kê</strong>
          <p>
            Thống kê được tính từ các câu bạn đã trả lời ở Luyện tập, Thi thử và Ôn câu sai trên máy này. Làm vài câu
            hoặc một đề thi thử, rồi quay lại đây để xem tỷ lệ đúng theo domain, kiểu bẫy hay mắc và mức sẵn sàng đi
            thi.
          </p>
          <div className="row">
            <Link href={`/practice/${slug}`} className="btn">
              Bắt đầu luyện tập
            </Link>
            <Link href={`/exam/${slug}`} className="btn btn-ghost">
              Làm đề thi thử
            </Link>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="stats">
      <h1>Thống kê {cert.code}</h1>
      {setBar}
      <p className="muted small">
        {s.totalAttempts} lượt trả lời · {s.answered}/{s.totalQuestions} câu đã làm · {s.exams.length} lần thi thử
      </p>

      <Readiness s={s} />
      <Suggestions s={s} slug={slug} />

      <h2>Tỷ lệ đúng theo domain</h2>
      <ul className="domain-stats">
        {s.domains.map((d) => {
          const weak = s.weakest?.id === d.id;
          return (
            <li key={d.id} className={weak ? "is-weak" : ""}>
              <div className="domain-line">
                <span className="domain-name">
                  {d.name} {weak && <span className="chip chip-warn">Yếu nhất</span>}
                </span>
                <span className="domain-num">{d.percent === null ? "chưa làm" : `${d.percent}%`}</span>
              </div>
              <span className="bar" aria-hidden>
                {d.percent !== null && <span style={{ width: `${Math.max(d.percent, 2)}%` }} className={d.percent >= 70 ? "ok" : "bad"} />}
              </span>
              <div className="domain-line small muted">
                <span>
                  {d.answered}/{d.total} câu đã làm{d.answered ? `, ${d.correct} câu đúng ở lần gần nhất` : ""}
                </span>
                <Link href={`/practice/${slug}?domain=${d.id}`}>Luyện domain này →</Link>
              </div>
            </li>
          );
        })}
      </ul>
      {s.weakest && s.weakest.answered < MIN_DOMAIN_ANSWERS && (
        <p className="muted small">Chưa domain nào có từ {MIN_DOMAIN_ANSWERS} câu trở lên nên &quot;yếu nhất&quot; mới là tạm tính.</p>
      )}

      <h2>Kiểu bẫy hay mắc</h2>
      {s.traps.length === 0 ? (
        <p className="muted">Hiện không có câu nào còn sai ở lần trả lời gần nhất.</p>
      ) : (
        <ul className="trap-stats">
          {s.traps.slice(0, 5).map((t) => (
            <li key={t.tag}>
              <span>{TRAP_TAGS[t.tag]}</span>
              <strong>{t.count} câu</strong>
            </li>
          ))}
        </ul>
      )}

      <h2>Điểm thi thử qua các lần</h2>
      {s.exams.length === 0 ? (
        <p className="muted">
          Chưa có lần thi thử nào. <Link href={`/exam/${slug}`}>Làm một đề</Link> để xem xu hướng điểm.
        </p>
      ) : (
        <>
          <ExamTrend exams={s.exams} passMark={s.readiness.passMark} />
          <table className="exam-table">
            <caption className="sr-only">Bảng điểm các lần thi thử</caption>
            <thead>
              <tr>
                <th>Lần</th>
                <th>Ngày</th>
                <th>Đề</th>
                <th>Đúng</th>
                <th>Điểm</th>
              </tr>
            </thead>
            <tbody>
              {[...s.exams].reverse().map((e, i) => (
                <tr key={e.at}>
                  <td>{s.exams.length - i}</td>
                  <td>{new Date(e.at).toLocaleString("vi-VN", { dateStyle: "short", timeStyle: "short" })}</td>
                  <td>
                    {EXAM_PRESETS.find((p) => p.id === e.preset)?.label ?? e.preset}
                    {qset === "all" && <span className="muted small"> · {setName(e.set)}</span>}
                  </td>
                  <td>
                    {e.correct}/{e.total}
                  </td>
                  <td className={e.percent >= s.readiness.passMark ? "ok" : "bad"}>{e.percent}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}

      <h2>Tiến độ ôn câu sai</h2>
      <ul className="stage-stats">
        {STAGES.map((d, i) => (
          <li key={d}>
            <strong>{s.review.byStage[i]}</strong>
            <span>Mốc {d} ngày</span>
          </li>
        ))}
        <li>
          <strong>{s.review.mastered}</strong>
          <span>Đã thuộc</span>
        </li>
      </ul>
      <p className="small">
        {s.review.due.length > 0 ? (
          <Link href={`/review/${slug}`}>{s.review.due.length} câu đến hạn hôm nay → Ôn ngay</Link>
        ) : (
          <span className="muted">
            Không có câu đến hạn hôm nay{s.review.nextDue ? `; lần ôn tiếp theo ${fmtDate(s.review.nextDue)}` : ""}.
          </span>
        )}
      </p>

      <details className="how">
        <summary>Cách tính các số liệu</summary>
        <ul>
          <li>Mỗi câu chỉ tính lần trả lời gần nhất (ở bất kỳ chế độ nào), để phản ánh mức nắm bài hiện tại.</li>
          <li>Domain yếu nhất: tỷ lệ đúng thấp nhất trong các domain đã làm từ {MIN_DOMAIN_ANSWERS} câu trở lên.</li>
          <li>Kiểu bẫy: đếm theo các câu mà lần gần nhất vẫn sai.</li>
          <li>Dữ liệu lấy từ trình duyệt trên máy này; máy khác sẽ có thống kê riêng cho đến khi có đăng nhập.</li>
        </ul>
      </details>
    </div>
  );
}

function Readiness({ s }: { s: StatsData }) {
  const r = s.readiness;
  const rows = [
    { label: `Điểm thi thử trung bình (${r.recentCount || 0}/${RECENT_EXAMS} lần gần nhất)`, value: r.parts.exam, w: r.weights.exam },
    { label: "Độ chính xác hiện tại (theo tỷ trọng domain)", value: r.parts.accuracy, w: r.weights.accuracy },
    { label: `Độ phủ ngân hàng câu hỏi (${s.answered}/${s.totalQuestions} câu)`, value: r.parts.coverage, w: r.weights.coverage },
  ].filter((x) => x.w > 0);
  return (
    <section className={`readiness tone-${r.level.tone}`}>
      <div className="readiness-head">
        <div className="score-big">
          {r.score}
          <small>/100</small>
        </div>
        <div>
          <strong>{r.level.label}</strong>
          <p className="muted small">
            Mức sẵn sàng là chỉ số tham khảo để tự theo dõi, không phải dự đoán điểm thi thật.
            {r.parts.exam === null && " Chưa có bài thi thử nên đây là tạm tính."}
          </p>
        </div>
      </div>
      <table className="formula">
        <caption className="sr-only">Cách tính mức sẵn sàng</caption>
        <tbody>
          {rows.map((x) => (
            <tr key={x.label}>
              <td>{x.label}</td>
              <td className="num">{x.value === null ? "–" : pct(x.value)}</td>
              <td className="num muted">× {pct(x.w)}</td>
              <td className="num">= {x.value === null ? 0 : Math.round(x.value * x.w * 100)}</td>
            </tr>
          ))}
          <tr className="total">
            <td colSpan={3}>Tổng (làm tròn)</td>
            <td className="num">{r.score}</td>
          </tr>
        </tbody>
      </table>
      <p className="muted small">
        Thang: dưới 50 chưa sẵn sàng · 50–69 đang tiến bộ · 70–84 gần sẵn sàng · từ 85 sẵn sàng. Mốc đạt tham khảo của
        thi thử là {r.passMark}%.
      </p>
    </section>
  );
}

function Suggestions({ s, slug }: { s: StatsData; slug: string }) {
  const now = useNow();
  const items: { text: string; href: string; cta: string }[] = [];
  if (s.review.due.length > 0)
    items.push({ text: `${s.review.due.length} câu sai đã đến hạn ôn hôm nay.`, href: `/review/${slug}`, cta: "Ôn câu sai" });
  if (s.weakest && s.weakest.percent !== null && s.weakest.percent < 85)
    items.push({
      text: `Domain yếu nhất: ${s.weakest.name} (${s.weakest.percent}% đúng).`,
      href: `/practice/${slug}?domain=${s.weakest.id}`,
      cta: "Luyện domain này",
    });
  const untouched = s.domains.filter((d) => d.answered === 0);
  if (untouched.length)
    items.push({
      text: `Còn ${untouched.length} domain chưa làm câu nào, ví dụ ${untouched[0].name}.`,
      href: `/practice/${slug}?domain=${untouched[0].id}`,
      cta: "Làm thử",
    });
  const lastExam = s.exams.at(-1);
  if (!lastExam || now - lastExam.at > 7 * 86_400_000)
    items.push({
      text: lastExam ? "Đã hơn 7 ngày chưa thi thử." : "Chưa có lần thi thử nào; điểm thi thử chiếm 50% mức sẵn sàng.",
      href: `/exam/${slug}`,
      cta: "Làm đề thi thử",
    });
  if (s.traps[0]) items.push({ text: `Bẫy hay mắc nhất: ${TRAP_TAGS[s.traps[0].tag]}. Đọc lại mẹo nhớ ở các câu này khi ôn.`, href: `/review/${slug}`, cta: "Xem câu sai" });

  if (!items.length) return null;
  return (
    <section className="suggest">
      <h2>Nên ôn gì tiếp</h2>
      <ul>
        {items.slice(0, 4).map((x) => (
          <li key={x.text}>
            <span>{x.text}</span>
            <Link href={x.href} className="btn btn-ghost">
              {x.cta}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Đường điểm thi thử (một chuỗi, trục 0–100%, đường mốc đạt). Rê chuột / chạm vào điểm để xem chi tiết. */
function ExamTrend({ exams, passMark }: { exams: (ExamRecord & { percent: number })[]; passMark: number }) {
  const [hover, setHover] = useState<number | null>(null);
  const W = 600;
  const H = 200;
  const pad = { l: 36, r: 16, t: 14, b: 26 };
  const x = (i: number) => (exams.length === 1 ? (pad.l + W - pad.r) / 2 : pad.l + (i * (W - pad.l - pad.r)) / (exams.length - 1));
  const y = (p: number) => pad.t + ((100 - p) * (H - pad.t - pad.b)) / 100;
  const path = exams.map((e, i) => `${i ? "L" : "M"}${x(i)},${y(e.percent)}`).join(" ");
  const last = exams.length - 1;
  const h = hover ?? null;

  return (
    <figure className="trend">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Điểm thi thử qua ${exams.length} lần, gần nhất ${exams[last].percent}%`}>
        {[0, 50, 100].map((g) => (
          <g key={g}>
            <line x1={pad.l} x2={W - pad.r} y1={y(g)} y2={y(g)} className="grid" />
            <text x={pad.l - 8} y={y(g)} className="axis" textAnchor="end" dominantBaseline="middle">
              {g}%
            </text>
          </g>
        ))}
        <line x1={pad.l} x2={W - pad.r} y1={y(passMark)} y2={y(passMark)} className="ref" />
        <text x={pad.l + 6} y={y(passMark) - 6} className="axis" textAnchor="start">
          Mốc {passMark}%
        </text>
        {exams.length > 1 && <path d={path} className="line" />}
        {exams.map((e, i) => (
          <g key={e.at} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)} onClick={() => setHover(i)}>
            <circle cx={x(i)} cy={y(e.percent)} r={16} className="hit" />
            <circle cx={x(i)} cy={y(e.percent)} r={5} className="dot-mark" />
            <text x={x(i)} y={H - 8} className="axis" textAnchor="middle">
              {i + 1}
            </text>
          </g>
        ))}
        {h === null && (
          <text x={x(last)} y={y(exams[last].percent) - 12} className="label" textAnchor={exams.length > 1 ? "end" : "middle"}>
            {exams[last].percent}%
          </text>
        )}
      </svg>
      {h !== null && (
        <div className="trend-tip" style={{ left: `${Math.min(82, Math.max(18, (x(h) / W) * 100))}%` }}>
          <strong>Lần {h + 1}</strong> · {fmtDate(exams[h].at)}
          <br />
          {exams[h].correct}/{exams[h].total} câu · {exams[h].percent}%
        </div>
      )}
      <figcaption className="muted small">Trục ngang: thứ tự lần thi. Đường đứt nét: mốc đạt tham khảo.</figcaption>
    </figure>
  );
}
