import type { Question } from "@/lib/types.ts";
// Các lô câu team đã làm giàu. Thêm một dòng import cho mỗi lô mới (scripts/enrich/prepare-batch.ts in sẵn dòng cần thêm).
import batch0001 from "./0001-0020.json";

export const CCAO_F_TEAM: Question[] = [batch0001].flat() as Question[];
