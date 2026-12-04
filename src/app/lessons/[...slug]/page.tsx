import Link from "next/link";

export default async function LessonPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const slug = (await params).slug.join("/");
  return (
    <div className="placeholder">
      <h1>Bài học: {slug}</h1>
      <p>Bài học này đang được soạn. Tạm thời hãy xem lại phần giải thích và mẹo nhớ của câu hỏi.</p>
      <Link href="/">← Về trang chủ</Link>
    </div>
  );
}
