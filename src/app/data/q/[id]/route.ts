import { QUESTION_BY_ID } from "@/data/questions/index.ts";

/**
 * Nội dung đầy đủ của một câu hỏi, tạo sẵn thành tệp tĩnh lúc build (/data/q/<id>).
 * Các trang chỉ nhận danh mục nhẹ (QuestionMeta) và tải câu khi cần, xem src/lib/questionLoader.ts.
 */
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return [...QUESTION_BY_ID.keys()].map((id) => ({ id }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const q = QUESTION_BY_ID.get((await params).id);
  if (!q) return new Response("Not found", { status: 404 });
  return Response.json(q);
}
