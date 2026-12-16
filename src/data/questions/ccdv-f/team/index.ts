import type { Question } from "@/lib/types.ts";
import batch0001 from "./0001-0025.json";
// Bộ đề chính CCDV-F (nguồn NxSkillUp, data/source/ccdv-f-nxskillup.json): các lô câu team đã làm giàu, id ccdv-f-0001… giữ số gốc.
// Thêm một dòng import cho mỗi lô mới rồi thêm vào mảng BATCHES (npm run enrich:prepare -- --cert ccdv-f <từ> <đến> in sẵn dòng cần thêm).
// Chưa có lô nào thì mảng rỗng, chứng chỉ có 0 câu.

const BATCHES: unknown[][] = [batch0001];

export const CCDV_F_TEAM = BATCHES.flat() as Question[];
