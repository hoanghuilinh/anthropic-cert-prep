import type { Question } from "@/lib/types.ts";
// Các lô câu team đã làm giàu. Thêm một dòng import cho mỗi lô mới (scripts/enrich/prepare-batch.ts in sẵn dòng cần thêm).
import batch0001 from "./0001-0020.json";
import batch0021 from "./0021-0045.json";
import batch0046 from "./0046-0070.json";
import batch0071 from "./0071-0095.json";
import batch0096 from "./0096-0120.json";
import batch0121 from "./0121-0145.json";
import batch0146 from "./0146-0170.json";
import batch0171 from "./0171-0195.json";
import batch0196 from "./0196-0220.json";
import batch0221 from "./0221-0245.json";
import batch0246 from "./0246-0270.json";
import batch0271 from "./0271-0295.json";
import batch0296 from "./0296-0320.json";
import batch0321 from "./0321-0345.json";
import batch0346 from "./0346-0370.json";
import batch0371 from "./0371-0395.json";
import batch0396 from "./0396-0420.json";
import batch0421 from "./0421-0445.json";
import batch0446 from "./0446-0470.json";
import batch0471 from "./0471-0495.json";
import batch0496 from "./0496-0520.json";
import batch0521 from "./0521-0545.json";
import batch0546 from "./0546-0570.json";
import batch0571 from "./0571-0595.json";
import batch0596 from "./0596-0620.json";

export const CCAO_F_TEAM: Question[] = [batch0001, batch0021, batch0046, batch0071, batch0096, batch0121, batch0146, batch0171, batch0196, batch0221, batch0246, batch0271, batch0296, batch0321, batch0346, batch0371, batch0396, batch0421, batch0446, batch0471, batch0496, batch0521, batch0546, batch0571, batch0596].flat() as Question[];
