import { S } from "./sources.ts";
import type { Lesson } from "./types.ts";

export const RELIABILITY: Lesson[] = [
  {
    slug: "reliability/reducing-hallucinations",
    domain: "output-quality",
    skills: ["hallucination-verification"],
    title: "Hallucination: nhận diện và giảm thiểu",
    summary: "Nhận ra dấu hiệu nội dung bịa và cách viết yêu cầu để câu trả lời bám vào nguồn.",
    keyPoints: [
      "Hallucination là khi Claude đưa ra thông tin nghe hợp lý nhưng sai hoặc không có trong nguồn; Claude có thể sai mà vẫn viết rất tự tin.",
      "Dấu hiệu mạnh: trích dẫn hay nghiên cứu không tìm thấy ở đâu, số liệu tự mâu thuẫn, chi tiết rất cụ thể về sự kiện mới mà không có nguồn.",
      "Giảm thiểu bằng guardrails: chỉ dùng tài liệu được cung cấp, yêu cầu trích đoạn liên quan, cho phép nói \"không có trong tài liệu\".",
      "Claude không mở được trang cần đăng nhập công ty; tóm tắt từ một link như vậy là không đáng tin. Hãy tải tài liệu lên hoặc dán nội dung.",
    ],
    whenToUse: [
      "Bất cứ khi nào nội dung sẽ được gửi ra ngoài hoặc dùng để ra quyết định.",
      "Hỏi đáp dựa trên một bộ tài liệu (sổ tay, quy định, hợp đồng).",
    ],
    whenNot: [
      "Đừng coi giọng văn tự tin, cấu trúc đẹp hay câu chữ trang trọng là bằng chứng đúng.",
      "Đừng \"ra lệnh không được sai\": không thay đổi cách Claude dùng nguồn.",
    ],
    example: {
      situation: "Một nhóm nhân sự hỏi Claude về chính sách nghỉ phép đã tải lên; đôi khi câu trả lời có điều khoản không có trong chính sách.",
      approach: "Thêm chỉ dẫn: chỉ trả lời từ tài liệu, trích đoạn liên quan cho mỗi ý, nếu không có thì nói rõ và hướng tới bộ phận nhân sự.",
    },
    traps: [
      "\"Tell Claude to never make mistakes\": tuyệt đối, vô tác dụng.",
      "\"Fill gaps with general knowledge\": khuyến khích chính hành vi cần tránh.",
      "\"Hỏi Claude có chắc không rồi tin\": tự xác nhận không phải bằng chứng.",
    ],
    recap: [
      "Dấu hiệu bịa: nguồn không tồn tại, số tự mâu thuẫn, chi tiết mới không nguồn.",
      "Guardrails: chỉ dùng tài liệu + trích dẫn + được nói \"không có\".",
      "Tự tin ≠ đúng.",
    ],
    terms: ["hallucination", "guardrails", "citation", "verification"],
    sources: [S.incorrect, S.guardrails, S.fakeLinks],
  },
  {
    slug: "reliability/verify-against-source",
    domain: "output-quality",
    skills: ["hallucination-verification"],
    title: "Kiểm chứng với nguồn gốc",
    summary: "Cách kiểm tra có hệ thống trước khi dùng nội dung do Claude soạn.",
    keyPoints: [
      "Xác định trước những nhận định và con số mà người đọc sẽ dựa vào, rồi đối chiếu từng cái với nguồn gốc.",
      "Yêu cầu Claude ghi vị trí (số trang, số điều khoản) và trích ngắn cho từng ý để đối chiếu nhanh.",
      "Với tài liệu bắt buộc phải đủ mục, lập checklist từ tài liệu gốc và so từng mục.",
      "Kiểm tra cả ngày và phạm vi của nguồn: nguồn chính thức nhưng đã cũ vẫn có thể sai với hiện tại.",
      "Xử lý tương xứng: giữ lại đúng phần chưa có căn cứ để xác minh, phần đã khớp nguồn đi tiếp.",
    ],
    whenToUse: [
      "Báo cáo gửi nhà tài trợ, thông cáo báo chí, thông báo cho khách hàng.",
      "Bản tóm tắt tài liệu dài mà bạn nghi bỏ sót.",
    ],
    whenNot: [
      "Đừng thay việc đối chiếu bằng việc hỏi lại Claude hay chạy lại để xem câu trả lời có giống nhau không.",
      "Đừng bỏ cả bản nháp chỉ vì một chỗ sai khi phần còn lại đã khớp nguồn.",
    ],
    example: {
      situation: "Claude tóm tắt tiêu chuẩn an toàn 40 trang thành quy trình; giám sát viên thấy thiếu một bước bắt buộc.",
      approach: "Lập checklist mọi mục bắt buộc từ tiêu chuẩn và đối chiếu quy trình từng mục, thay vì chỉ thêm bước đã thấy.",
    },
    traps: [
      "Gửi trước rồi kiểm tra sau.",
      "Chỉ sửa lỗi đã thấy mà bỏ qua nghi ngờ còn lỗi khác.",
      "\"Nguồn là trang chính phủ nên chắc chắn đúng\" dù trang đã cũ nhiều năm.",
    ],
    recap: [
      "Liệt kê điều quan trọng, đối chiếu nguồn, sửa, rồi mới gửi.",
      "Trích dẫn + vị trí giúp kiểm tra nhanh; checklist giúp không sót.",
      "Chính thức chưa chắc đã hiện hành.",
    ],
    terms: ["verification", "citation", "hallucination"],
    sources: [S.incorrect, S.citations],
  },
  {
    slug: "reliability/leading-questions",
    domain: "output-quality",
    skills: ["hallucination-verification"],
    title: "Câu hỏi dẫn dắt",
    summary: "Vì sao câu hỏi đã giả định sẵn kết luận cho ra câu trả lời một chiều, và cách hỏi khách quan.",
    keyPoints: [
      "Leading question là câu hỏi đã chứa sẵn kết luận (\"rõ ràng tốt hơn, đúng không?\", \"giải thích vì sao khách thích...\").",
      "Claude làm theo yêu cầu; hỏi một phía thì nhận câu trả lời một phía.",
      "Cách sửa: hỏi trung lập, nêu tiêu chí đánh giá, yêu cầu cả điểm mạnh và điểm yếu, bám vào dữ liệu có sẵn.",
    ],
    whenToUse: [
      "Khi cần đánh giá cân bằng để báo cáo lên trên hoặc ra quyết định.",
      "Khi phân tích phản hồi khách hàng, so sánh phương án.",
    ],
    whenNot: [
      "Khi bạn chủ đích cần một phía (ví dụ soạn lập luận cho một bên trong buổi tranh biện), hãy ghi rõ đó là một phía, đừng trình bày như đánh giá khách quan.",
    ],
    example: {
      situation: "Một giám đốc yêu cầu \"ba lý do tuần làm bốn ngày làm giảm năng suất\" và định trình như bản tóm lược khách quan.",
      approach: "Hỏi lại: bằng chứng ủng hộ và phản đối là gì, theo những tiêu chí nào, và mức độ chắc chắn của từng bằng chứng.",
    },
    traps: [
      "\"Xin thêm lý do\": vẫn một phía.",
      "\"Hỏi Claude có thiên vị không rồi chấp nhận\": tự xác nhận.",
      "\"Claude sẽ tự cân bằng\": không, nó trả lời đúng câu được hỏi.",
    ],
    recap: [
      "Câu hỏi định sẵn kết luận thì nhận câu trả lời một chiều.",
      "Hỏi trung lập + tiêu chí + cả hai phía + bám dữ liệu.",
    ],
    terms: ["leading-question"],
    sources: [S.incorrect],
  },
  {
    slug: "reliability/testing-prompts",
    domain: "output-quality",
    skills: ["fitness-for-purpose"],
    title: "Kiểm thử prompt trước khi dùng rộng",
    summary: "Xây một evaluation set nhỏ để biết prompt có đủ tốt cho cả nhóm hay chưa.",
    keyPoints: [
      "Evaluation set là bộ ví dụ thật, đa dạng, có cả ca khó, kèm tiêu chí thế nào là đạt.",
      "Viết tiêu chí trước khi chạy để đánh giá nhất quán, không cảm tính.",
      "Chạy prompt cũ và mới trên cùng bộ để so sánh trước khi thay trên môi trường thật.",
      "Bổ sung ca mới vào bộ khi gặp lỗi trong thực tế.",
    ],
    whenToUse: [
      "Trước khi cả nhóm dùng một prompt mới.",
      "Trước khi thay đổi lớn một prompt đang chạy tốt.",
    ],
    whenNot: [
      "Việc cá nhân làm một lần: không cần cả một bộ kiểm thử.",
    ],
    example: {
      situation: "Một trưởng nhóm mới thử prompt tóm tắt ticket trên hai ticket dễ và định triển khai cho cả nhóm.",
      approach: "Gom khoảng hai mươi ticket thật, có ca mơ hồ và nhiều vấn đề, ghi tiêu chí bản tóm tắt đạt, rồi chạy prompt trên toàn bộ.",
    },
    traps: [
      "Chỉ thử ví dụ prompt đã làm tốt.",
      "Triển khai rồi chờ người dùng phàn nàn.",
      "Để Claude tự chấm mà không có tiêu chí.",
    ],
    recap: [
      "Ví dụ thật, đa dạng, có ca khó + tiêu chí viết trước.",
      "So sánh trước và sau khi đổi prompt.",
    ],
    terms: ["evaluation", "prompt"],
    sources: [S.tests],
  },
];
