import type { LessonDepth } from "../types.ts";

/** Phần đào sâu của các bài viết thêm theo exam guide v1.1 (src/data/lessons/v11.ts). */
export const V11: Record<string, LessonDepth> = {
  "reliability/fitness-for-purpose": {
    why: [
      "Claude viết trôi chảy ở mọi chất lượng nội dung, nên văn phong không cho biết output có đúng hay đủ không. Chỉ đối chiếu với yêu cầu, nguồn và chuẩn nghề nghiệp mới cho biết.",
      "Xếp vào ba loại giúp chọn đúng việc tiếp theo: dùng ngay, nhờ Claude sửa, hay chuyển người có chuyên môn. Thiếu bước này, người ta hoặc gửi đi bản chưa đạt, hoặc tốn công kiểm kỹ cả những bản rủi ro thấp.",
    ],
    contrasts: [
      {
        situation: "Claude soạn thư thông báo đổi lịch giao hàng cho 200 khách; ngày giờ khớp lịch mới nhưng thư không nói khách cần làm gì nếu muốn đổi lại.",
        wrong: "Gửi luôn vì thông tin ngày giờ đã đúng.",
        right: "Xếp vào loại cần sửa vì thiếu phần hướng dẫn khách, yêu cầu Claude thêm cách liên hệ đổi lịch, rồi đọc lại trước khi gửi.",
      },
    ],
    trapNotes: [
      { trap: "Đáp án chỉ kiểm sự thật mà bỏ người đọc và mục đích.", spot: "Đề nhắc tới người đọc cụ thể (hội đồng, khách hàng, cơ quan): output phải hợp với họ, không chỉ đúng." },
      { trap: "Đáp án bắt chuyên gia duyệt mọi thứ.", spot: "Đề có bản nháp nội bộ, sai dễ sửa: mức kiểm tra nhẹ là đủ." },
      { trap: "Đáp án nhờ Claude tự chấm bản của mình là đủ.", spot: "Claude giúp rà được, nhưng đối chiếu với nguồn và yêu cầu vẫn là việc của người dùng." },
    ],
    confusions: [
      { with: "Hallucination detection", diff: "Phát hiện hallucination chỉ hỏi \"có đúng với nguồn không\"; fitness for purpose hỏi thêm \"có đủ, đúng trọng tâm, hợp người đọc không\"." },
    ],
    checklist: [
      "Output khớp yêu cầu: người đọc, mục tiêu, ràng buộc?",
      "Số liệu và nhận định khớp nguồn?",
      "Có thiếu phần được yêu cầu, có thừa phần lạc đề?",
      "Xếp loại: dùng ngay, cần sửa, hay cần người có chuyên môn sửa?",
    ],
  },
  "ai-fluency/end-to-end-workflows": {
    why: [
      "Mỗi chặng cần một năng lực khác: Research giỏi tìm và trích nguồn, code execution tính chính xác, chat giỏi tổng hợp và viết. Gộp hết vào một yêu cầu thì Claude phải đoán, và lỗi ở chặng đầu lan tới kế hoạch cuối mà không ai thấy.",
      "Điểm kiểm tra giữa các chặng rẻ hơn nhiều so với sửa ở cuối: sửa một con số ở bước phân tích chỉ mất vài phút, còn phát hiện nó sau khi kế hoạch đã trình thì mất uy tín.",
    ],
    contrasts: [
      {
        situation: "Một chuyên viên cần đánh giá ba nhà cung cấp cho hợp đồng lớn, có báo giá dạng bảng tính và yêu cầu kỹ thuật từ bộ phận sản xuất.",
        wrong: "Dán hết tài liệu vào một chat, nhờ Claude \"so sánh và chọn nhà cung cấp tốt nhất\".",
        right: "Chốt tiêu chí với bộ phận sản xuất, dùng code execution để so giá trên cùng đơn vị, kiểm thông tin công khai về nhà cung cấp bằng Research có nguồn, rồi nhờ Claude viết khuyến nghị nêu rõ giả định để trưởng phòng quyết.",
      },
    ],
    trapNotes: [
      { trap: "Đáp án bắt đầu bằng viết kế hoạch.", spot: "Đề có yêu cầu còn mơ hồ: bước đầu đúng là làm rõ yêu cầu." },
      { trap: "Đáp án để Claude tính số liệu trong lời văn.", spot: "Đề có phép tính cần chính xác: dùng code execution trên dữ liệu đã tải." },
      { trap: "Đáp án tin hết báo cáo Research.", spot: "Trích dẫn giúp kiểm nhanh hơn, không thay cho việc kiểm." },
    ],
    confusions: [
      { with: "Prompt chaining", diff: "Prompt chaining là kỹ thuật tách một nhiệm vụ thành các prompt nối tiếp; quy trình trọn vẹn còn gồm chọn tính năng cho từng chặng và điểm kiểm tra của con người." },
    ],
    checklist: [
      "Yêu cầu đã rõ: người đọc, quyết định, hạn chót, tiêu chí?",
      "Nguồn nghiên cứu quan trọng đã được mở và kiểm?",
      "Con số đến từ code execution, không phải Claude nhẩm?",
      "Kế hoạch ghi rõ giả định và người duyệt?",
    ],
  },
  "ai-fluency/capability-communication": {
    why: [
      "Người ít biết về AI thường rơi vào một trong hai cực: tin AI làm được mọi thứ, hoặc cho rằng AI vô dụng. Cả hai đều dẫn tới quyết định sai: giao quá tay hoặc bỏ qua lợi ích thật.",
      "Nói rõ phần con người vẫn giữ làm người nghe yên tâm hơn chứ không kém đi: họ thấy ai chịu trách nhiệm và lỗi được bắt ở đâu. Đó là lý do đề thi coi lời hứa \"không cần người kiểm\" là sai.",
    ],
    contrasts: [
      {
        situation: "Một trưởng nhóm giới thiệu cho nhân viên quy trình mới: Claude soạn nháp báo cáo tuần từ số liệu bán hàng.",
        wrong: "\"Từ giờ Claude làm báo cáo, mọi người không cần xem nữa.\"",
        right: "\"Claude soạn nháp và tính số liệu bằng code execution; mỗi người vẫn kiểm phần khu vực mình và thêm nhận định về khách hàng, phần Claude không biết.\"",
      },
    ],
    trapNotes: [
      { trap: "Đáp án hứa độ chính xác tuyệt đối hay tự động hoàn toàn.", spot: "Có chữ \"always\", \"never\", \"fully automated\", \"replace\": thường là nói quá." },
      { trap: "Đáp án quá dè dặt, chỉ nói rủi ro.", spot: "Exam guide yêu cầu không nói giảm: phải nêu cả lợi ích thực tế." },
      { trap: "Đáp án dùng thuật ngữ kỹ thuật với lãnh đạo.", spot: "Người nghe cần biết kết quả công việc, không cần biết tên model hay token." },
    ],
    confusions: [
      { with: "Disclosure (minh bạch về việc dùng AI)", diff: "Disclosure là cho người nhận biết có AI tham gia; capability communication là giải thích AI làm được gì và không làm được gì để người khác quyết định." },
    ],
    checklist: [
      "Đã nói Claude làm được gì cho đúng việc này?",
      "Đã nói phần chưa chắc chắn và cách kiểm?",
      "Đã nói bước nào con người giữ hoặc duyệt?",
      "Kết quả mong đợi có đo được, lấy từ chạy thử thật?",
    ],
  },
  "projects-skills/config-lifecycle": {
    why: [
      "Một Project là nhiều lớp chồng lên nhau, mỗi lớp thay đổi theo nhịp riêng: instructions đổi khi quy trình đổi, knowledge đổi khi tài liệu đổi, Skill đổi khi người tạo cập nhật, memory thay đổi qua từng cuộc chat. Lỗi thường đến từ một lớp lệch nhịp với các lớp còn lại.",
      "Sửa nhiều lớp cùng lúc có thể làm output tốt lên nhưng không cho biết vì sao, nên lần sau lỗi lại xuất hiện. Sửa từng lớp và thử lại cùng yêu cầu mẫu mới tìm ra nguyên nhân thật.",
    ],
    contrasts: [
      {
        situation: "Báo cáo tuần do một Skill định dạng bỗng đổi thứ tự các mục, đúng tuần người tạo Skill cập nhật mẫu mới.",
        wrong: "Thêm vào Project instructions một đoạn dài mô tả lại thứ tự cũ.",
        right: "Xem phiên bản Skill: nếu nhóm vẫn dùng mẫu cũ thì báo người tạo Skill; nếu nhóm đã đổi sang mẫu mới thì cập nhật các chỗ khác cho khớp.",
      },
    ],
    trapNotes: [
      { trap: "Đáp án thêm chỉ dẫn để \"đè\" lên knowledge cũ.", spot: "Tệp cũ vẫn còn trong Project thì vẫn có thể được dùng; gỡ tệp mới là sửa tận gốc." },
      { trap: "Đáp án tạo Project mới từ đầu.", spot: "Mất cấu hình đang tốt; chỉ cần sửa lớp hỏng." },
      { trap: "Đáp án đổi model.", spot: "Thông tin cũ không phải lỗi năng lực của model." },
    ],
    confusions: [
      { with: "Prompt diagnosis (domain 1)", diff: "Chẩn đoán prompt xét một yêu cầu đang viết; configuration degradation xét cấu hình đã chạy tốt nay kém đi theo thời gian." },
    ],
    checklist: [
      "Instructions còn khớp quy trình hiện tại?",
      "Knowledge có tệp cũ, trùng, hay bản chụp đã lỗi thời?",
      "Skill có vừa đổi phiên bản?",
      "Memory có giữ thông tin hết đúng?",
      "Sửa một lớp, thử lại cùng yêu cầu mẫu.",
    ],
  },
  "responsible-use/use-case-appropriateness": {
    why: [
      "Câu hỏi \"Claude có làm được không\" và \"có nên giao cho Claude không\" khác nhau. Nhiều việc Claude làm được về kỹ thuật nhưng ảnh hưởng tới quyền lợi của một người, nên cần con người có chuyên môn chịu trách nhiệm.",
      "Ghi lý do cho mỗi kết luận giúp tổ chức áp dụng nhất quán: lần sau gặp đề xuất tương tự, người khác dựa vào lý do đó thay vì đánh giá lại từ đầu.",
      "Skill và connector bên thứ ba có thể chứa chỉ dẫn hoặc code làm Claude làm việc ngoài ý muốn hay gửi dữ liệu ra ngoài. Vì vậy trung tâm trợ giúp của Claude khuyên chỉ cài từ nguồn tin cậy và đọc kỹ trước khi bật.",
    ],
    contrasts: [
      {
        situation: "Một nhân viên chăm sóc khách hàng muốn cài Skill tìm được trên mạng để tóm tắt hồ sơ khách hàng.",
        wrong: "Cài ngay vì Skill có nhiều lượt dùng.",
        right: "Kiểm quy trình duyệt Skill của tổ chức; nếu được phép thì đọc các tệp, script và chỗ kết nối ra ngoài trước khi bật, và chỉ thử trên dữ liệu không nhạy cảm.",
      },
      {
        situation: "Một nhóm muốn Claude viết đánh giá năm sao từ khách hàng không có thật để đăng lên trang bán hàng.",
        wrong: "Đồng ý nhưng yêu cầu viết cho tự nhiên hơn.",
        right: "Xếp vào không phù hợp: đánh lừa người đọc, trái Usage Policy; ghi lý do và đề xuất cách hợp lệ như mời khách thật để lại đánh giá.",
      },
    ],
    trapNotes: [
      { trap: "Đáp án chỉ có hai mức được hoặc không.", spot: "Exam guide có mức giữa: phù hợp nếu có biện pháp bảo vệ; đề hay dùng mức này cho việc rủi ro cao." },
      { trap: "Đáp án coi người duyệt bất kỳ là đủ.", spot: "Việc rủi ro cao cần người đủ chuyên môn và có quyền sửa." },
      { trap: "Đáp án tin Skill hay connector vì phổ biến.", spot: "Mức độ phổ biến không thay cho việc đọc nội dung và quy trình duyệt." },
    ],
    confusions: [
      { with: "Chính sách AI của tổ chức", diff: "Chính sách tổ chức nói tổ chức cho phép gì; Usage Policy nói Anthropic cho phép gì. Việc phải hợp cả hai mới phù hợp." },
    ],
    checklist: [
      "Việc có trái Usage Policy hay chính sách tổ chức?",
      "Có thuộc nhóm rủi ro cao không? Có thì cần người đủ chuyên môn duyệt và báo có AI.",
      "Có dùng Skill hay connector bên thứ ba? Đã đọc và được duyệt chưa?",
      "Xếp mức và ghi lý do.",
    ],
  },
};
