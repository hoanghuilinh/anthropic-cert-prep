import { S } from "./sources.ts";
import type { Lesson } from "./types.ts";

export const PROMPTING: Lesson[] = [
  {
    slug: "prompting/audience-and-context",
    domain: "task-prompting",
    skills: ["prompt-construction"],
    title: "Nêu rõ người đọc, mục đích và bối cảnh",
    summary: "Phần lớn kết quả chung chung đến từ prompt thiếu bối cảnh; thêm đúng thông tin là cách sửa nhanh nhất.",
    keyPoints: [
      "Cho Claude biết: kết quả dành cho ai, dùng để làm gì, cần đạt điều gì.",
      "Thêm bối cảnh cụ thể (vai trò, trình độ người đọc, ràng buộc) và tiêu chí thế nào là tốt.",
      "Khi xin góp ý, nêu mục tiêu của văn bản và tiêu chí góp ý (độ rõ, độ dài, giọng văn), không chỉ hỏi \"có góp ý gì không\".",
      "Lời nhắc chung như \"làm tốt hơn\", \"cố hết sức\", viết in hoa hay thêm lời lịch sự không thay được thông tin.",
    ],
    whenToUse: [
      "Kết quả quá khó, quá chung chung hoặc không hợp người đọc.",
      "Bản tóm tắt cho người bận cần ra quyết định nhanh.",
    ],
    whenNot: [
      "Đừng rút ngắn prompt bằng cách bỏ chính phần bối cảnh.",
    ],
    example: {
      situation: "Một giáo viên nhờ \"giải thích quang hợp\" và nhận câu trả lời quá khó với học sinh 10 tuổi.",
      approach: "Nêu rõ: giải thích cho trẻ 10 tuổi, trong một bài học ngắn, dùng ví dụ đời thường.",
    },
    traps: [
      "\"Lặp lại yêu cầu cho tới khi ra kết quả khác\": prompt không đổi thì Claude vẫn không biết người đọc là ai.",
      "\"Xin bản dài và chi tiết hơn\" khi vấn đề là không hợp người đọc.",
    ],
    recap: [
      "Ai đọc, để làm gì, thế nào là tốt.",
      "Lời nhắc chung chung không thay được bối cảnh.",
    ],
    terms: ["prompt", "context"],
    sources: [S.promptIntro, S.bestPractices],
  },
  {
    slug: "prompting/structure-and-format",
    domain: "task-prompting",
    skills: ["prompt-construction"],
    title: "Cấu trúc yêu cầu và định dạng đầu ra",
    summary: "Đánh số yêu cầu, đưa khung mẫu, chọn định dạng hợp với mục đích và tách nội dung dán vào khỏi chỉ dẫn.",
    keyPoints: [
      "Yêu cầu nhiều phần: đánh số từng phần và xin tiêu đề cho mỗi phần, hoặc đưa một output template / dàn ý.",
      "So sánh nhiều lựa chọn theo nhiều tiêu chí: xin bảng (lựa chọn là hàng, tiêu chí là cột).",
      "Ràng buộc nên cụ thể, đo được: \"tối đa 90 ký tự\", \"năm gạch đầu dòng, quyết định lên đầu\".",
      "Khi dán email, hợp đồng, nhiều tài liệu: bọc từng phần trong XML tags có tên (như <email>, <contract>) và nói rõ đó là nội dung, không phải chỉ dẫn.",
    ],
    whenToUse: [
      "Claude bỏ sót phần được yêu cầu.",
      "Kết quả khó so sánh, sai độ dài hay sai định dạng.",
      "Claude nhầm nội dung được dán vào với chỉ dẫn.",
    ],
    whenNot: [
      "Đừng xin \"dài và chi tiết hơn\" khi người đọc cần đọc nhanh.",
    ],
    example: {
      situation: "Prompt xin \"email chào mừng, lịch tuần đầu và danh sách tài khoản cần tạo\", nhưng Claude chỉ viết email.",
      approach: "Đánh số ba yêu cầu, mỗi yêu cầu một tiêu đề, kèm dàn ý câu trả lời mong muốn.",
    },
    traps: [
      "\"Hãy kỹ lưỡng hơn\", \"đọc kỹ hơn\": không tạo cấu trúc.",
      "\"Đổi thứ tự dán tài liệu\" khi Claude trộn lẫn nội dung: chưa tách bạch.",
    ],
    recap: [
      "Đánh số + khung mẫu để không sót phần.",
      "So sánh nhiều tiêu chí: bảng. Ràng buộc: cụ thể, đo được.",
      "Nội dung dán vào: bọc trong XML tags.",
    ],
    terms: ["template", "xml-tags", "prompt-injection"],
    sources: [S.pe, S.promptHelp],
  },
  {
    slug: "prompting/few-shot-examples",
    domain: "task-prompting",
    skills: ["prompt-construction"],
    title: "Few-shot: dạy bằng ví dụ",
    summary: "Một hai ví dụ mẫu thường giúp Claude bám định dạng và giọng văn tốt hơn nhiều dòng mô tả.",
    keyPoints: [
      "Few-shot prompting là đưa vài ví dụ đầu ra mẫu để Claude bắt chước định dạng, độ dài và giọng văn.",
      "Kết hợp ví dụ với mô tả các phần bắt buộc để kết quả nhất quán.",
      "Ví dụ nên là mẫu đã duyệt, đúng chuẩn bạn muốn.",
    ],
    whenToUse: [
      "Kết quả mỗi lần một kiểu trong khi cần cùng bố cục.",
      "Cần đúng giọng văn của thương hiệu.",
    ],
    whenNot: [
      "Khi muốn ý tưởng thật đa dạng, quá nhiều ví dụ có thể khiến Claude bám sát ví dụ.",
    ],
    example: {
      situation: "Bản tóm tắt chiến dịch hằng tuần mỗi lần một cấu trúc, không dán được vào mẫu báo cáo.",
      approach: "Đưa một bản tóm tắt mẫu đã duyệt và mô tả từng phần bắt buộc.",
    },
    traps: [
      "Nhầm few-shot với prompt chaining hay retrieval.",
      "\"Rút ngắn prompt\" hoặc \"đổi model\" để sửa sự thiếu nhất quán.",
    ],
    recap: [
      "Cần cùng định dạng / giọng văn: đưa ví dụ mẫu (few-shot).",
    ],
    terms: ["few-shot", "template"],
    sources: [S.pe],
  },
  {
    slug: "prompting/iterative-refinement",
    domain: "task-prompting",
    skills: ["prompt-diagnosis"],
    title: "Sửa dần qua nhiều vòng",
    summary: "Cải thiện kết quả bằng các thay đổi có mục tiêu và giữ lại những gì đã đạt.",
    keyPoints: [
      "So sánh kết quả với điều mong muốn, xác định khoảng cách, rồi sửa đúng chỗ.",
      "Trong cuộc chat dài, ràng buộc nêu từ đầu có thể bị lấn át; nhắc lại ràng buộc đó cùng những gì đã thống nhất trong một tin nhắn.",
      "Xác định lỗi thuộc loại nào: thiếu bối cảnh, chỉ dẫn mơ hồ, thiếu ràng buộc, hay sai chiến lược cho loại việc. Lỗi nhỏ thì sửa tiếp trong chat; chat đã dài và lệch hướng thì tóm tắt điều đã chốt rồi làm lại ở chat mới; sai chiến lược (một prompt cho việc cần nhiều bước, hỏi kiến thức cần nguồn mới mà không dùng Research) thì đổi cách làm.",
      "Xây prompt dùng lại được: nêu nhiệm vụ và người đọc, thêm ví dụ và định dạng, thử với dữ liệu thật, rồi chỉnh theo kết quả.",
    ],
    whenToUse: [
      "Kết quả gần đúng nhưng còn lệch một chỗ.",
      "Một yêu cầu bắt buộc từ đầu bị rơi mất sau nhiều vòng góp ý.",
    ],
    whenNot: [
      "Đừng viết lại toàn bộ prompt khi chỉ một chỗ sai: dễ mất những gì đã đạt.",
    ],
    example: {
      situation: "Sau nhiều lượt, bản FAQ đã đúng văn phong nhưng mất câu miễn trừ trách nhiệm yêu cầu từ đầu.",
      approach: "Nhắc lại yêu cầu câu miễn trừ cùng các quyết định văn phong đã thống nhất trong một tin nhắn.",
    },
    traps: [
      "\"Bắt đầu lại từ đầu\" (change everything).",
      "\"Tự sửa tay sau khi đăng\".",
    ],
    recap: [
      "Một thay đổi có mục tiêu mỗi lần; giữ cái đã đạt.",
      "Chat dài: nhắc lại ràng buộc cùng thành quả.",
    ],
    terms: ["iteration", "prompt"],
    sources: [S.promptHelp, S.bestPractices],
  },
  {
    slug: "prompting/prompt-chaining",
    domain: "task-prompting",
    skills: ["task-decomposition"],
    title: "Prompt chaining và chia nhỏ nhiệm vụ",
    summary: "Tách việc lớn thành các bước nối tiếp để dễ kiểm tra và sửa, nhưng đừng chia vụn.",
    keyPoints: [
      "Prompt chaining: kết quả của bước trước là đầu vào của bước sau (ví dụ rút đầu việc trước, rồi soạn email).",
      "Lợi ích: mỗi bước dễ kiểm tra, sửa được một bước yếu mà không làm lại tất cả.",
      "Tài liệu dài nhiều nguồn: thống nhất mục tiêu và dàn ý, soạn từng phần từ nguồn của nó, kiểm tra, rồi mới tổng hợp phần tóm tắt cuối cùng.",
      "Chia quá vụn khiến nội dung liên quan bị tách rời; gom các ý liên quan vào cùng một phần.",
    ],
    whenToUse: [
      "Một prompt gánh nhiều nhiệm vụ khác nhau và cho kết quả không ổn định.",
      "Báo cáo lớn ghép từ nhiều nguồn.",
    ],
    whenNot: [
      "Việc đơn giản một bước.",
      "Đừng kỳ vọng chaining bảo đảm không lỗi hay luôn nhanh hơn, hay bỏ được bước người xem lại.",
    ],
    example: {
      situation: "Một prompt vừa đọc biên bản họp dài, vừa rút đầu việc, vừa soạn email cho từng người; kết quả thất thường.",
      approach: "Tách thành các prompt riêng: rút đầu việc trước, kiểm tra, rồi dùng danh sách đó để soạn email.",
    },
    traps: [
      "\"Thêm chữ cẩn thận vào prompt duy nhất\".",
      "Viết phần tóm tắt trước khi các phần được kiểm tra.",
      "\"Guarantees no errors\", \"always faster\".",
    ],
    recap: [
      "Nhiều nhiệm vụ trong một prompt: tách bước, nối kết quả.",
      "Tóm tắt luôn làm sau cùng; đừng chia vụn.",
    ],
    terms: ["prompt-chaining", "prompt"],
    sources: [S.pe],
  },
  {
    slug: "prompting/brainstorming",
    domain: "task-prompting",
    skills: ["prompt-construction"],
    title: "Brainstorm với Claude",
    summary: "Muốn ý tưởng mới thì xin nhiều, đa dạng, và chọn lọc sau.",
    keyPoints: [
      "Xin số lượng lớn ý tưởng, chia theo nhiều góc nhìn khác nhau.",
      "Tách bước nghĩ ý tưởng và bước chọn lọc; áp tiêu chí (ngân sách, khả thi) sau khi đã có danh sách.",
      "Giới hạn chặt (chỉ ba ý, bỏ ý lạ) ngay từ đầu làm kết quả quen thuộc, an toàn.",
    ],
    whenToUse: [
      "Đặt tên, chương trình mới, cách tiếp cận mới.",
    ],
    whenNot: [
      "Khi cần một câu trả lời chính xác duy nhất.",
    ],
    example: {
      situation: "Claude cứ gợi ý ba ý tưởng quen thuộc cho chương trình khách hàng thân thiết.",
      approach: "Xin hai mươi ý theo các góc hợp tác, trải nghiệm, cộng đồng; sau đó mới lọc theo ngân sách và khả thi.",
    },
    traps: [
      "\"Chỉ xin một ý tốt nhất\", \"giới hạn ba gạch đầu dòng\", \"bỏ mọi ý nghe lạ\".",
    ],
    recap: [
      "Nhiều ý, nhiều góc, lọc sau.",
    ],
    terms: ["prompt"],
    sources: [S.bestPractices],
  },
];
