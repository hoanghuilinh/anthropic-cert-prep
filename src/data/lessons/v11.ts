import { S } from "./sources.ts";
import type { Lesson } from "./types.ts";

/**
 * Bài viết thêm cho các kỹ năng exam guide v1.1 nêu đích danh mà bộ bài cũ chưa có
 * (xem docs/AUDIT-v1.1.md, mục 2). Mỗi bài một kỹ năng chính.
 */
export const V11_LESSONS: Lesson[] = [
  {
    slug: "reliability/fitness-for-purpose",
    domain: "output-quality",
    skills: ["fitness-for-purpose", "review-depth"],
    title: "Output có đạt mục đích không: dùng được, cần sửa hay cần người sửa",
    summary:
      "Đánh giá output theo việc nó sẽ được dùng vào đâu, rồi xếp vào một trong ba loại: dùng được ngay, cần sửa, hoặc cần người có chuyên môn sửa.",
    keyPoints: [
      "So output với ba thứ: yêu cầu ban đầu (mục tiêu, người đọc, ràng buộc), tài liệu nguồn, và chuẩn nghề nghiệp của loại sản phẩm đó.",
      "Bốn tiêu chí: chính xác (đúng với nguồn), đầy đủ (không thiếu phần được yêu cầu), đúng trọng tâm (không lan man, không lạc đề), hợp mục đích (đúng giọng, độ dài, định dạng cho người đọc).",
      "Dùng được ngay: đạt cả bốn tiêu chí và rủi ro khi sai thấp. Cần sửa: lỗi về cách viết, định dạng, độ dài mà bạn hoặc Claude sửa được bằng một lượt chỉnh. Cần người sửa: sai sự thật, thiếu căn cứ, hay phần cần chuyên môn hoặc thẩm quyền mà bạn không có.",
      "Đọc trôi chảy và tự tin không có nghĩa là đúng. Một bản nháp viết hay nhưng thiếu một điều kiện quan trọng vẫn chưa đạt mục đích.",
    ],
    whenToUse: [
      "Trước khi gửi, đăng, hay dùng output để ra quyết định.",
      "Khi phải chọn giữa vài bản Claude viết ra cho cùng một việc.",
    ],
    whenNot: [
      "Đừng chấm output chỉ theo cảm giác \"đọc thấy ổn\" mà không đối chiếu yêu cầu và nguồn.",
      "Đừng bắt mọi output đi qua cùng một mức kiểm tra: ghi chú nội bộ và văn bản gửi khách hàng cần mức khác nhau.",
    ],
    example: {
      situation:
        "Claude tóm tắt báo cáo khảo sát 40 trang cho ban giám đốc. Số liệu khớp nguồn, nhưng bản tóm tắt dùng nhiều thuật ngữ chuyên môn và bỏ qua phần kiến nghị mà ban giám đốc cần để quyết định.",
      approach:
        "Xếp vào loại cần sửa: nội dung đúng nhưng chưa đạt mục đích. Yêu cầu Claude viết lại cho người đọc không chuyên và thêm phần kiến nghị, rồi đối chiếu lại các con số trước khi gửi.",
    },
    traps: [
      "Coi output đúng sự thật là đã dùng được.",
      "Gửi luôn vì đọc thấy trôi chảy, chuyên nghiệp.",
      "Bắt chuyên gia duyệt mọi bản nháp, kể cả ghi chú nội bộ rủi ro thấp.",
    ],
    recap: [
      "Bốn tiêu chí: chính xác, đầy đủ, đúng trọng tâm, hợp mục đích.",
      "Ba loại: dùng được ngay, cần sửa, cần người có chuyên môn sửa.",
    ],
    terms: ["fitness-for-purpose", "external-delivery", "human-review", "discernment"],
    sources: [S.guide, S.discernment, S.incorrect],
  },
  {
    slug: "ai-fluency/end-to-end-workflows",
    domain: "workflow-design",
    skills: ["end-to-end-workflows", "capability-selection"],
    title: "Làm một sản phẩm trọn vẹn với Claude: từ yêu cầu tới kế hoạch",
    summary:
      "Một báo cáo nghiên cứu, phân tích hay kế hoạch đi qua bốn chặng; mỗi chặng dùng đúng tính năng và có điểm kiểm tra trước khi sang chặng sau.",
    keyPoints: [
      "Chặng 1, làm rõ yêu cầu: ai đọc, quyết định gì, hạn chót, phạm vi, tiêu chí thành công. Nhờ Claude hỏi lại những điểm còn mơ hồ trước khi bắt tay vào làm.",
      "Chặng 2, nghiên cứu có nguồn: dùng Research hoặc web search để có báo cáo kèm trích dẫn; mở và kiểm các nguồn quan trọng trước khi dựa vào.",
      "Chặng 3, phân tích dữ liệu: tải dữ liệu lên và dùng code execution cho phép tính cần chính xác (tổng, tỷ lệ, xu hướng), không để Claude tự nhẩm.",
      "Chặng 4, tổng hợp thành kế hoạch hành động: việc gì, ai làm, khi nào, rủi ro, giả định; ghi rõ phần nào dựa trên dữ liệu, phần nào là giả định cần người xác nhận.",
      "Giữ mạch giữa các chặng bằng một Project (tài liệu yêu cầu, kết quả từng chặng trong knowledge) thay vì một cuộc chat dài vô tận.",
    ],
    whenToUse: [
      "Sản phẩm lớn, nhiều nguồn, cần vừa nghiên cứu vừa tính toán (đề xuất mở rộng, kế hoạch nhân sự, đánh giá nhà cung cấp).",
    ],
    whenNot: [
      "Đừng gộp cả bốn chặng vào một prompt rồi nhận một bản kế hoạch không ai kiểm được.",
      "Đừng nhảy thẳng tới viết kế hoạch khi yêu cầu và số liệu chưa được xác nhận.",
    ],
    example: {
      situation:
        "Một quản lý vận hành cần kế hoạch mở thêm hai điểm giao hàng để trình hội đồng sau ba tuần, dựa trên 12 tháng số liệu giao hàng và quy định địa phương.",
      approach:
        "Tạo Project; chặng 1 chốt câu hỏi của hội đồng và tiêu chí chọn điểm; chặng 2 dùng Research về quy định, kiểm các nguồn chính; chặng 3 tải số liệu và dùng code execution để tính nhu cầu theo khu vực; chặng 4 nhờ Claude viết kế hoạch có rủi ro và giả định, rồi người phụ trách duyệt trước khi trình.",
    },
    traps: [
      "Một prompt khổng lồ cho cả quy trình.",
      "Dùng con số Claude tự tính trong lời văn thay vì kết quả code execution.",
      "Tin báo cáo Research mà không mở nguồn nào.",
    ],
    recap: [
      "Yêu cầu, nghiên cứu có nguồn, phân tích bằng code execution, kế hoạch hành động.",
      "Mỗi chặng có điểm kiểm tra; Project giữ mạch giữa các chặng.",
    ],
    terms: ["research", "code-execution", "project", "citation", "prompt-chaining"],
    sources: [S.guide, S.research, S.files, S.projects],
  },
  {
    slug: "ai-fluency/capability-communication",
    domain: "workflow-design",
    skills: ["capability-communication"],
    title: "Giải thích Claude làm được gì cho người ít biết về AI",
    summary:
      "Khi đề xuất dùng Claude cho lãnh đạo hay đồng nghiệp chưa quen AI, nói rõ việc Claude làm tốt, việc không chắc, phần con người vẫn giữ và kết quả thực tế mong đợi.",
    keyPoints: [
      "Bốn phần nên có: Claude làm được gì trong việc cụ thể này; việc gì Claude làm chưa chắc chắn (sự thật cần kiểm, phán đoán cần chuyên môn); bước nào con người vẫn xem hoặc quyết định; kết quả mong đợi đo bằng gì.",
      "Không nói quá: tránh \"tự động hoàn toàn\", \"không bao giờ sai\", \"thay được nhân viên\". Không nói giảm: tránh \"chỉ là công cụ gõ chữ\" khiến người nghe bỏ lỡ lợi ích thật.",
      "Nói bằng kết quả công việc của người nghe (thời gian soạn, số lỗi, thời gian phản hồi), không bằng thuật ngữ kỹ thuật.",
      "Đưa ví dụ thật từ đợt chạy thử, kèm cả chỗ Claude làm sai và cách quy trình bắt được lỗi đó.",
    ],
    whenToUse: [
      "Trình bày đề xuất dùng Claude cho lãnh đạo, khách hàng, hoặc nhóm sẽ làm việc cùng output.",
      "Nhân viên lo bị thay thế hoặc quá tin vào AI.",
    ],
    whenNot: [
      "Đừng hứa con số chưa đo được trong lúc chạy thử.",
      "Đừng giấu bước con người duyệt để quy trình nghe gọn hơn.",
    ],
    example: {
      situation:
        "Một quản lý trình hội đồng đề xuất dùng Claude soạn nháp thư trả lời khiếu nại. Hội đồng hỏi: \"Vậy là AI tự trả lời khách hàng à?\"",
      approach:
        "Trả lời: Claude soạn nháp từ hồ sơ khiếu nại và chính sách hiện hành; nhân viên đọc, sửa và bấm gửi; các trường hợp bồi thường vẫn do trưởng nhóm quyết. Trong đợt thử, thời gian soạn giảm khoảng một nửa và nhân viên đã sửa vài nháp viện dẫn sai điều khoản.",
    },
    traps: [
      "Hứa \"chính xác 100%\" để dễ được duyệt.",
      "Nói quá kỹ thuật (model, token) với người không cần biết.",
      "Nói giảm tới mức không ai thấy lý do để dùng.",
    ],
    recap: [
      "Làm được gì, chưa chắc gì, con người giữ gì, kết quả đo bằng gì.",
      "Không nói quá, không nói giảm; dùng ví dụ thật từ đợt chạy thử.",
    ],
    terms: ["delegation-labels", "human-review", "hallucination", "ai-fluency"],
    sources: [S.guide, S.fourDs, S.delegation],
  },
  {
    slug: "projects-skills/config-lifecycle",
    domain: "config-knowledge",
    skills: ["config-lifecycle", "connector-knowledge"],
    title: "Khi Project đang chạy tốt bỗng kém đi: tìm đúng lớp gây lỗi",
    summary:
      "Một cấu hình từng cho output tốt có thể kém dần mà không báo lỗi. Xét lần lượt bốn lớp: instructions, knowledge, Skill, memory, rồi sửa đúng lớp đó.",
    keyPoints: [
      "Instructions lỗi thời: quy tắc cũ (tên chỉ số, mẫu báo cáo, chính sách) vẫn nằm trong Project instructions sau khi nhóm đã đổi cách làm.",
      "Knowledge cũ hoặc trùng: bản cũ và bản mới của cùng tài liệu cùng nằm trong Project; tệp tải lên là bản chụp tại thời điểm tải nên không tự cập nhật khi bản gốc thay đổi (Google Doc thêm qua Drive vào Project riêng tư thì tự đồng bộ).",
      "Skill đổi phiên bản: Skill được chia sẻ tự cập nhật khi người tạo sửa; Skill công bố cho tổ chức giữ bản đã duyệt cho tới khi bản mới được duyệt. Output đổi cách trình bày cùng lúc với một lần cập nhật Skill là dấu hiệu cần xem Skill.",
      "Memory tích luỹ: memory có thể giữ chi tiết đã hết đúng; xem lại, sửa hoặc xoá mục sai trong Settings hoặc trang của Project. Mỗi Project có memory riêng.",
      "Mỗi lần chỉ sửa một lớp rồi thử lại cùng một yêu cầu mẫu, để biết lớp nào là nguyên nhân.",
    ],
    whenToUse: [
      "Output của một Project dùng lâu dài bắt đầu sai số liệu, sai định dạng, dùng thông tin cũ.",
      "Khi bàn giao Project cho người khác hoặc định kỳ rà soát cấu hình.",
    ],
    whenNot: [
      "Đừng viết lại toàn bộ instructions hay tạo Project mới khi chưa biết lớp nào hỏng.",
      "Đừng đổi sang model mạnh hơn để \"chữa\" lỗi do knowledge cũ.",
    ],
    example: {
      situation:
        "Project trả lời câu hỏi phúc lợi dùng tốt nhiều tháng, nay bắt đầu nêu mức hỗ trợ của năm ngoái. Knowledge có cả tệp chính sách năm ngoái và năm nay.",
      approach:
        "Lớp gây lỗi là knowledge: gỡ tệp năm ngoái, giữ một bản hiện hành, thử lại các câu hỏi mẫu, rồi ghi ngày rà soát tiếp theo. Nếu là Project riêng tư và chính sách nằm trên Google Docs, thêm tệp qua Drive để nó tự đồng bộ bản mới nhất; Project được chia sẻ chưa dùng được cách này nên phải thay tệp mỗi khi có bản mới.",
    },
    traps: [
      "Thêm dòng \"chỉ dùng tài liệu mới nhất\" vào instructions trong khi tệp cũ vẫn còn.",
      "Đổi nhiều thứ cùng lúc nên không biết thay đổi nào có tác dụng.",
      "Đổ lỗi cho model.",
    ],
    recap: [
      "Bốn lớp: instructions, knowledge, Skill, memory.",
      "Tìm lớp gây lỗi, sửa từng lớp, thử lại cùng yêu cầu mẫu.",
    ],
    terms: ["configuration-degradation", "project-knowledge", "project-instructions", "skill", "project-memory"],
    sources: [S.guide, S.projects, S.useSkills, S.memory],
  },
  {
    slug: "responsible-use/use-case-appropriateness",
    domain: "responsible-governance",
    skills: ["use-case-appropriateness"],
    title: "Việc này có nên giao cho Claude không: phù hợp, cần biện pháp bảo vệ, hay không phù hợp",
    summary:
      "Xét một đề xuất dùng Claude theo bản chất công việc, giới hạn của việc giao cho AI, mức tin cậy với Skill và connector bên thứ ba, và Usage Policy của Anthropic, rồi xếp vào một trong ba mức kèm lý do.",
    keyPoints: [
      "Phù hợp: rủi ro thấp, sai dễ phát hiện và dễ sửa (soạn nháp nội bộ, tóm tắt cuộc họp, gợi ý ý tưởng).",
      "Phù hợp nếu có biện pháp bảo vệ: có lợi nhưng sai thì ảnh hưởng tới người khác; cần người duyệt, nguồn để đối chiếu, dữ liệu đã che, quy trình được tổ chức duyệt.",
      "Không phù hợp: trái Usage Policy (mạo danh, đánh lừa người khác, gian lận), trái chính sách tổ chức, hoặc giao trọn cho AI một quyết định cần trách nhiệm và phán đoán của con người.",
      "Usage Policy (hiệu lực 12/11/2026) có nhóm việc rủi ro cao (pháp lý, y tế, tài chính, tín dụng, bảo hiểm, nhà ở, việc làm, giáo dục, tiếp cận dịch vụ). Ở đó phải có người đủ chuyên môn xem và có quyền sửa trước khi khuyến nghị được dùng, và người chịu ảnh hưởng phải được cho biết có AI tham gia.",
      "Skill và connector bên thứ ba: chỉ cài từ nguồn tin cậy; với nguồn kém tin cậy (kể cả đồng nghiệp gửi) thì đọc nội dung, script và chỗ kết nối ra ngoài trước khi bật, và theo quy trình duyệt của tổ chức.",
    ],
    whenToUse: [
      "Có người đề xuất dùng Claude cho việc mới, nhất là việc ảnh hưởng tới khách hàng, nhân viên hay quyết định về một người.",
      "Định cài Skill hoặc connector không do tổ chức cung cấp.",
    ],
    whenNot: [
      "Đừng trả lời \"được\" hay \"không\" mà không ghi lý do: kết luận cần ghi lại để người khác kiểm và áp dụng lại.",
      "Đừng coi \"có người duyệt\" là đủ nếu người duyệt không có chuyên môn hay quyền sửa.",
    ],
    example: {
      situation:
        "Phòng nhân sự muốn Claude chấm điểm và xếp hạng ứng viên rồi tự gửi thư từ chối cho người dưới ngưỡng.",
      approach:
        "Sàng lọc ứng viên thuộc nhóm rủi ro cao về việc làm. Xếp vào mức chỉ phù hợp nếu có biện pháp bảo vệ: Claude có thể tóm tắt hồ sơ theo tiêu chí, nhưng người tuyển dụng có chuyên môn phải xem và quyết định, ứng viên được biết có AI tham gia, và không có thư từ chối tự động. Ghi lý do vào hồ sơ đánh giá.",
    },
    traps: [
      "Chỉ hỏi \"Claude làm được không\" mà không hỏi \"có nên giao không\".",
      "Cài Skill bên thứ ba vì tiện, chưa đọc nội dung.",
      "Coi một người duyệt hình thức là biện pháp bảo vệ.",
    ],
    recap: [
      "Ba mức: phù hợp, phù hợp nếu có biện pháp bảo vệ, không phù hợp; luôn kèm lý do.",
      "Việc rủi ro cao: người đủ chuyên môn duyệt và người chịu ảnh hưởng được báo có AI.",
    ],
    terms: ["usage-policy", "third-party-skill", "over-delegation", "human-review", "governance"],
    sources: [S.guide, S.aup, S.useSkills],
  },
];
