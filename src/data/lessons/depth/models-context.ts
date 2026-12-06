import type { LessonDepth } from "../types.ts";

export const MODELS_CONTEXT: Record<string, LessonDepth> = {
  "models-context/choosing-a-model": {
    why: [
      "Các dòng model đánh đổi giữa năng lực suy luận, tốc độ và chi phí. Model mạnh hơn xử lý tốt hơn việc phức tạp nhưng chậm và tốn hơn; model nhẹ nhanh và rẻ, đủ tốt cho việc đơn giản. Không có model \"tốt nhất cho mọi việc\", chỉ có model hợp với từng việc.",
      "Bốn câu hỏi quyết định: việc khó đến đâu (cần nhiều bước suy luận không), sai thì hậu quả thế nào, khối lượng lớn hay nhỏ, cần nhanh đến mức nào. Phân loại hàng nghìn bình luận theo quy tắc rõ, sai dễ sửa: model nhẹ. Phân tích một lần cho quyết định của hội đồng quản trị: model mạnh.",
      "Có thể kết hợp nhiều model trong cùng một quy trình: model nhanh cho bước rà soát sơ bộ khối lượng lớn, model mạnh và người xem lại cho bước kết luận quan trọng.",
    ],
    contrasts: [
      {
        situation: "Một nhóm cần gắn nhãn 8.000 bình luận ngắn vào sáu nhóm cố định; cần nhanh và tiết kiệm.",
        wrong: "Dùng Opus với effort cao nhất cho từng bình luận vì \"model mạnh nhất luôn đúng\".",
        right: "Dùng Haiku cho cả lô, kiểm tra một mẫu và sửa nhãn sai khi phát hiện.",
      },
      {
        situation: "Một chuyên viên đang dùng Haiku để định dạng danh sách, rồi cần một phân tích nhiều bước dựa trên các tin nhắn trước.",
        wrong: "Giữ nguyên model và thêm \"hãy suy nghĩ thật kỹ\".",
        right: "Chuyển cuộc chat sang model mạnh hơn trước khi gửi yêu cầu phân tích.",
      },
    ],
    trapNotes: [
      { trap: "\"Always use the most capable model\" hoặc \"model nào cũng được\".", spot: "Từ tuyệt đối về lựa chọn model luôn sai." },
      { trap: "Model mạnh cho việc đơn giản, khối lượng lớn.", spot: "Đề có \"8.000\", \"rules are simple\", \"speed and cost matter\": model nhẹ." },
      { trap: "Model nhẹ cho việc quan trọng, nhiều bước.", spot: "Đề có \"board\", \"high-stakes\", \"depth matters more than speed\": model mạnh." },
    ],
    confusions: [
      { with: "Effort", diff: "Đổi model là đổi năng lực nền và chi phí mỗi token; đổi effort là điều chỉnh mức suy nghĩ trong cùng một model. Hướng dẫn chính thức: đổi một thiết lập mỗi lần, thử effort trước rồi mới đổi model." },
      { with: "Chi phí mỗi token và chi phí mỗi việc", diff: "Model mạnh tốn hơn cho mỗi token, nhưng với việc dài và khó thường xong trong ít lượt hơn, nên chi phí cho cả việc có thể thấp hơn." },
    ],
    checklist: [
      "Việc có cần nhiều bước suy luận không?",
      "Sai thì hậu quả lớn hay dễ sửa?",
      "Khối lượng lớn hay làm một lần?",
      "Tốc độ và chi phí quan trọng đến đâu?",
    ],
  },
  "models-context/effort-and-thinking": {
    why: [
      "Một số bài toán cần nhiều bước trung gian: xét từng ràng buộc, thử phương án, kiểm tra lại. Cho Claude suy nghĩ nhiều hơn trước khi trả lời (effort cao hơn; ở model cũ có thể bật thêm thinking) giúp đi qua các bước đó cẩn thận hơn, nên kết quả tốt hơn với bài toán phức tạp.",
      "Suy nghĩ nhiều hơn tốn thời gian và hạn mức. Với việc đơn giản như sửa chính tả, mức suy nghĩ cao không cải thiện kết quả mà chỉ làm chậm. Đặt effort tương xứng với độ khó là cách dùng hiệu quả.",
      "Suy nghĩ lâu hơn không tạo ra thông tin mới. Nếu câu hỏi cần dữ kiện sau mốc dữ liệu huấn luyện, giải pháp là web search hoặc Research; nếu prompt thiếu bối cảnh, giải pháp là sửa prompt.",
    ],
    contrasts: [
      {
        situation: "Một giám sát ca cần lịch trực hai tuần thoả mười hai quy tắc, dữ liệu nhân viên đã đưa đủ.",
        wrong: "Bật Research để tìm thêm thông tin về xếp lịch trên web.",
        right: "Tăng effort để Claude suy luận kỹ qua các ràng buộc (model cũ: bật thinking).",
      },
      {
        situation: "Một trợ lý bán hàng để effort cao nhất cho mọi việc và hết hạn mức ngay đầu tuần.",
        wrong: "Giữ effort cao nhất và chuyển luôn sang model lớn nhất.",
        right: "Giảm effort cho việc vặt (sửa lỗi, rút gọn tiêu đề), giữ effort cao cho việc phân tích phức tạp.",
      },
    ],
    trapNotes: [
      { trap: "Dùng công cụ tra cứu cho bài toán đã đủ dữ liệu.", spot: "Đề có \"không cần thông tin bên ngoài\": loại web search, Research." },
      { trap: "Lặp lại cùng tiêu chí khi prompt đã rõ mà kết quả vẫn nông.", spot: "Prompt đã được chỉnh hai lần: bước tiếp là nâng model hoặc effort." },
      { trap: "Effort cao cho mọi việc.", spot: "Đề có \"chậm\", \"hết hạn mức\", \"việc đơn giản\": giảm effort." },
    ],
    confusions: [
      { with: "Web search / Research", diff: "Effort và extended thinking cải thiện suy luận trên thông tin đã có; web search và Research mang thông tin mới vào." },
    ],
    checklist: [
      "Bài toán có nhiều ràng buộc, nhiều bước không? Có thì tăng effort.",
      "Việc đơn giản? Giảm effort để nhanh và đỡ tốn hạn mức.",
      "Câu hỏi có cần thông tin mới không? Dùng công cụ tra cứu, không phải effort.",
      "Prompt đã đủ bối cảnh chưa trước khi tăng effort?",
    ],
  },
  "models-context/long-conversations": {
    why: [
      "Mỗi lượt trả lời, Claude xử lý lại toàn bộ nội dung cuộc chat đang có. Cuộc chat càng dài, tài liệu đính kèm càng nhiều thì mỗi lượt càng tốn nhiều token: chậm hơn, tiêu hạn mức nhanh hơn, và đến lúc chạm giới hạn context window.",
      "Trong một cuộc chat rất dài, các chi tiết ở đầu dễ bị lấn át bởi khối lượng nội dung phía sau. Đó là lý do quyết định đã chốt từ tuần đầu có thể bị \"quên\" hoặc mâu thuẫn.",
      "Bản tổng kết đã kiểm tra nén những điều quan trọng vào ít chữ; mở chat mới từ bản đó vừa giữ được thông tin vừa trả lại không gian. Tài liệu ổn định (hướng dẫn thương hiệu, hợp đồng) đặt trong Project để không phải dán lại.",
    ],
    contrasts: [
      {
        situation: "Một người tổ chức sự kiện lập kế hoạch với Claude trong một chat suốt một tháng; câu trả lời chậm và nói ngược quyết định cũ.",
        wrong: "Chép toàn bộ cuộc chat cũ vào chat mới.",
        right: "Nhờ Claude viết bản tổng kết các điểm đã thống nhất, xem lại, mở chat mới từ bản đó; hợp đồng địa điểm và kịch bản chương trình đặt trong Project.",
      },
      {
        situation: "Một chuyên viên tải 40 báo cáo dài để hỏi một câu chỉ liên quan hai báo cáo.",
        wrong: "Dán nội dung các báo cáo dưới dạng chữ cho đỡ tốn chỗ.",
        right: "Mở chat mới chỉ với hai báo cáo liên quan (hoặc các phần liên quan), có nhãn rõ ràng.",
      },
    ],
    trapNotes: [
      { trap: "Đổi sang model nhỏ nhất để nhanh hơn.", spot: "Vấn đề là lượng nội dung, không phải model; model nhỏ còn có thể làm chất lượng giảm." },
      { trap: "Mang nguyên vấn đề sang chat mới (tải lại mọi bản nháp, dán toàn bộ lịch sử).", spot: "Đáp án đúng luôn có bước tóm tắt hoặc chọn lọc." },
      { trap: "\"Dán dạng chữ sẽ tốn ít hơn\".", spot: "Token tính theo lượng nội dung; cùng nội dung thì tốn tương đương." },
    ],
    confusions: [
      { with: "Memory", diff: "Memory nhớ thông tin về bạn giữa các chat; nó không thay cho việc tổng kết một dự án đang làm. Bản tổng kết do bạn kiểm tra là nguồn đáng tin hơn." },
    ],
    checklist: [
      "Cuộc chat đã quá dài hoặc có cảnh báo về độ dài chưa?",
      "Đã có bản tổng kết được kiểm tra trước khi sang chat mới chưa?",
      "Chỉ mang theo tài liệu còn cần chưa?",
      "Tài liệu ổn định đã đặt trong Project chưa?",
    ],
  },
};
