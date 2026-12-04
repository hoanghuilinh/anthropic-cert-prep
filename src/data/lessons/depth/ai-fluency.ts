import type { LessonDepth } from "../types.ts";

export const AI_FLUENCY: Record<string, LessonDepth> = {
  "ai-fluency/four-ds": {
    why: [
      "Khung 4D chia việc làm việc với AI thành bốn năng lực tách biệt, ứng với bốn thời điểm: trước khi làm (Delegation: có nên giao không, giao phần nào), khi giao (Description: mô tả yêu cầu), khi nhận kết quả (Discernment: đánh giá), và xuyên suốt (Diligence: trách nhiệm, minh bạch).",
      "Câu hỏi thi thường mô tả một hành động và hỏi nó thuộc năng lực nào. Cách nhanh nhất là hỏi: hành động này đang làm gì với AI? Quyết định chia việc, viết yêu cầu, đánh giá đầu ra, hay chịu trách nhiệm với người khác?",
      "Bốn năng lực bổ sung cho nhau: prompt rất tốt (Description) không thay được việc kiểm tra kết quả (Discernment), và kiểm tra kỹ không thay được việc quyết định có nên dùng AI cho việc đó không (Delegation).",
    ],
    contrasts: [
      {
        situation: "Một thủ thư muốn danh sách sách đọc tốt hơn từ Claude. Hành động nào là Description?",
        wrong: "Kiểm tra xem mọi cuốn sách được gợi ý có thật không (đó là Discernment).",
        right: "Nêu độ tuổi, trình độ đọc, chủ đề, độ dài danh sách và thông tin cần hiển thị cho mỗi cuốn.",
      },
      {
        situation: "Một phòng nghiên cứu dùng Claude soạn báo cáo công khai. Hành động nào là Diligence?",
        wrong: "Quyết định phần nào Claude soạn (đó là Delegation).",
        right: "Thêm đoạn nêu AI được dùng thế nào và ai đã xem lại, chịu trách nhiệm.",
      },
    ],
    trapNotes: [
      { trap: "Nhầm Description với Discernment.", spot: "Description xảy ra trước khi có kết quả (viết yêu cầu); Discernment xảy ra sau (đánh giá kết quả)." },
      { trap: "Nhầm Diligence với Delegation.", spot: "Delegation là chia việc; Diligence là trách nhiệm và minh bạch với người khác." },
      { trap: "Đáp án là khái niệm ngoài 4D (data minimization, RAG).", spot: "Câu hỏi hỏi năng lực 4D thì chỉ một trong bốn tên đó là đúng." },
    ],
    confusions: [
      { with: "Human review", diff: "Người xem lại đầu ra là một hành động Discernment; quyết định ai là người quyết định cuối cùng là Delegation." },
    ],
    checklist: [
      "Hành động là chia việc? Delegation.",
      "Là viết hoặc làm rõ yêu cầu? Description.",
      "Là đánh giá đầu ra? Discernment.",
      "Là minh bạch, chịu trách nhiệm? Diligence.",
    ],
  },
  "ai-fluency/delegation": {
    why: [
      "AI và con người mạnh ở những việc khác nhau. AI làm nhanh và ổn định các việc tính toán, tổng hợp, soạn nháp, phân loại khối lượng lớn. Con người cần thiết cho phán đoán giá trị, cân nhắc tác động tới người khác, việc cần thẩm quyền và chịu trách nhiệm. Delegation tốt đặt mỗi phần việc vào đúng chỗ.",
      "Mức giám sát nên tỷ lệ với rủi ro: sai thì có sửa được không, hậu quả cho ai, ai chịu trách nhiệm. Việc nội bộ, dễ sửa thì kiểm tra ngẫu nhiên là đủ; việc ảnh hưởng tới khách hàng hay quyết định về con người thì cần người xem kỹ và quyết định.",
      "Bỏ hẳn AI vì một phần nhỏ công việc nhạy cảm là lãng phí. Cách tốt hơn là tách phần nhạy cảm ra cho người, phần lặp lại vẫn để AI hỗ trợ.",
    ],
    contrasts: [
      {
        situation: "Văn phòng giao thông dùng code execution để tính lượng khách và chi phí 60 tuyến xe buýt, soạn danh sách tuyến có thể giảm chuyến.",
        wrong: "Để Claude tự công bố lịch chạy đã giảm.",
        right: "Claude tính toán và soạn danh sách nháp; quản lý cân nhắc tác động tới cộng đồng và ra quyết định cuối cùng.",
      },
      {
        situation: "Nhóm xử lý 400 email gia hạn mỗi tháng, vài email liên quan tranh chấp hợp đồng.",
        wrong: "Ngừng dùng Claude cho mọi email vì có email nhạy cảm.",
        right: "Claude soạn thư gia hạn thông thường để nhân viên kiểm tra nhanh; email tranh chấp chuyển cho quản lý tài khoản.",
      },
    ],
    trapNotes: [
      { trap: "Để AI tự quyết định việc có hệ quả.", spot: "Đề có \"publish directly\", \"send without review\" với việc ảnh hưởng nhiều người: sai." },
      { trap: "Để AI chọn tiêu chí hoặc ưu tiên giá trị.", spot: "Chọn điều gì quan trọng là phán đoán của con người, không giao cho AI." },
      { trap: "Duyệt từng mục với việc rủi ro thấp, hoặc làm lại toàn bộ bằng tay.", spot: "Giám sát quá mức cũng là đáp án sai khi đề nhấn mạnh \"dễ sửa\", \"tốn nhiều giờ\"." },
    ],
    confusions: [
      { with: "Human oversight (sử dụng có trách nhiệm)", diff: "Human oversight nhấn mạnh yêu cầu con người quyết định với việc có hệ quả; Delegation rộng hơn: chia mọi phần việc theo thế mạnh và rủi ro." },
    ],
    checklist: [
      "Phần việc nào là tính toán, tổng hợp, soạn nháp (giao AI)?",
      "Phần nào cần phán đoán, thẩm quyền, trách nhiệm (giữ cho người)?",
      "Sai thì sửa được không, hậu quả cho ai?",
      "Mức giám sát đã tương xứng rủi ro chưa?",
    ],
  },
};
