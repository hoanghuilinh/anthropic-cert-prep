import type { Question } from "@/lib/types.ts";
// Các lô câu team đã làm giàu. Thêm một dòng import cho mỗi lô mới (scripts/enrich/prepare-batch.ts in sẵn dòng cần thêm).
import batch0001 from "./0001-0020.json";
import batch0021 from "./0021-0045.json";

export const CCAO_F_TEAM: Question[] = [batch0001, batch0021].flat() as Question[];
