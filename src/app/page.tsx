import { Dashboard } from "@/components/Dashboard.tsx";
import { CERTS } from "@/data/certs.ts";
import { termsFor } from "@/data/glossary.ts";
import { lessonsFor } from "@/data/lessons/index.ts";
import { QUESTION_META } from "@/data/questions/index.ts";

/** Trang chủ: bảng điều khiển của chứng chỉ đang mở (hiện chỉ CCAO-F); đổi chứng chỉ ở đầu thanh bên. */
export default function Home() {
  const cert = CERTS.find((c) => c.status === "active")!;
  return (
    <Dashboard cert={cert} questions={QUESTION_META[cert.code]} lessonCount={lessonsFor(cert.code).length} termCount={termsFor(cert.code).length} />
  );
}
