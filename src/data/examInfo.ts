import type { CertCode } from "@/lib/types.ts";

/**
 * Thông tin chính thức về kỳ thi, lấy từ exam guide của Anthropic (tóm tắt và link ở docs/exam-guide-ccao-f.md).
 * Không tự thêm số liệu: mọi dòng ở đây phải có trong exam guide. Exam guide đổi thì sửa file này cùng
 * src/data/certs.ts (domain) và src/lib/exam.ts (cấu hình Thi thử).
 */
export interface ExamInfo {
  guide: { version: string; effective: string; url: string; checked: string };
  /** Bản trước, để người học biết điều gì vừa đổi. */
  previous?: { version: string; effective: string; url: string; changes: string[] };
  facts: { label: string; value: string }[];
  scoring: string[];
  /** Câu hỏi đo gì và không đo gì. */
  itemStyle: string[];
  registration: string[];
  policies: { title: string; items: string[] }[];
  /** App mô phỏng kỳ thi tới đâu, chỗ nào khác đề thật. */
  simulation: string[];
}

export const EXAM_INFO: Partial<Record<CertCode, ExamInfo>> = {
  "CCAO-F": {
    guide: {
      version: "1.1",
      effective: "7/12/2026",
      url: "https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946609/Claude_Certified_Associate_-_Foundations_Exam_Guide_Updated_Dec_7.pdf",
      checked: "6/12/2026",
    },
    previous: {
      version: "1.0",
      effective: "7/2026",
      url: "https://everpath-course-content.s3-accelerate.amazonaws.com/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1783542847/Claude+Certified+Associate+%E2%80%93+Foundations+Exam+Guide.pdf",
      changes: [
        "Số câu từ 60 lên 70 (60 câu tính điểm, 10 câu không tính điểm); thời gian vẫn 120 phút.",
        "Từ 7 domain còn 6: bỏ Troubleshooting and Optimization; chẩn đoán prompt chuyển vào domain 1, cấu hình kém đi theo thời gian chuyển vào domain 5.",
        "Câu hỏi ghi rõ là dạng tình huống (scenario-based); mỗi domain có các kỹ năng mô tả chi tiết hơn.",
        "Bốn năng lực AI Fluency (Delegation, Description, Discernment, Diligence) nằm dưới mục tiêu của mọi domain.",
      ],
    },
    facts: [
      { label: "Mã thi", value: "CCAO-F" },
      { label: "Số câu", value: "70 câu, trong đó 60 câu tính điểm và 10 câu không tính điểm (không đánh dấu, không ảnh hưởng điểm)" },
      { label: "Dạng câu", value: "Trắc nghiệm theo tình huống; mỗi câu ghi rõ số đáp án cần chọn" },
      { label: "Thời gian", value: "120 phút" },
      { label: "Điểm đạt", value: "720 điểm quy đổi trên thang 100–1.000" },
      { label: "Hình thức", value: "Có giám thị, thi online (OnVUE) hoặc tại trung tâm Pearson" },
      { label: "Điều kiện", value: "Không có; khuyến nghị đã dùng Claude thường xuyên trong công việc" },
      { label: "Lệ phí", value: "99 USD (giá lúc thanh toán đã trừ ưu đãi theo hạng đối tác)" },
      { label: "Hiệu lực", value: "12 tháng kể từ ngày cấp" },
    ],
    scoring: [
      "Bài thi so với một chuẩn cố định (criterion-referenced), không so với thí sinh khác.",
      "Mốc 720 do hội đồng chuyên gia đặt theo năng lực của thí sinh vừa đủ chuẩn. Exam guide không công bố cách quy đổi từ số câu đúng sang điểm, nên không có tỷ lệ phần trăm chính thức tương ứng với 720.",
      "Kết quả gồm đạt / không đạt, điểm quy đổi, và phần trăm câu đúng theo từng domain. Phần trăm theo domain chỉ để tham khảo, không dùng để quyết định đạt.",
      "10 câu không tính điểm trộn lẫn với câu tính điểm và không được đánh dấu, nên hãy dành thời gian cho mọi câu.",
    ],
    itemStyle: [
      "Câu hỏi đo khả năng phán đoán trong tình huống công việc thực tế.",
      "Không đòi nhớ số liệu công bố như giá, kích thước context window hay rate limit.",
      "Bốn năng lực AI Fluency (Delegation, Description, Discernment, Diligence) có mặt trong mọi domain.",
    ],
    registration: [
      "Vào trang chứng chỉ trên Anthropic Partner Academy, đọc exam guide, điều khoản và chính sách thi.",
      "Bấm Register, xác nhận hồ sơ thi, rồi chuyển sang Pearson.",
      "Ở Pearson chọn thi online hoặc tại trung tâm, chọn ngày giờ và thanh toán.",
      "Thi online đổi lịch hoặc huỷ được đến 1 giờ trước giờ thi, thi tại trung tâm đến 48 giờ trước; muộn hơn thì mất lệ phí. Huỷ thì được hoàn tiền tự động trong 7–10 ngày làm việc.",
    ],
    policies: [
      {
        title: "Ngày thi",
        items: [
          "Mang giấy tờ tuỳ thân có ảnh do nhà nước cấp, còn hạn, tên trùng khớp tên đăng ký. Tên tự sửa được một lần trong hồ sơ thi ở Partner Academy.",
          "Không ghi chú, sách, điện thoại, màn hình phụ, đồng hồ thông minh, kính thông minh, tai nghe. Giấy nháp, nếu có, do giám thị cấp.",
          "Thi online phải luôn trong khung hình webcam; không trao đổi với ai; không chụp, chép nội dung đề.",
          "Trước khi thi phải chấp nhận thoả thuận bảo mật (NDA); không chấp nhận thì phiên thi kết thúc, không hoàn tiền.",
          "Không đến hoặc đến muộn quá giờ cho phép thì mất lệ phí và phải đăng ký lại.",
        ],
      },
      {
        title: "Thi lại",
        items: [
          "Chờ 14 ngày sau lần trượt thứ nhất, 30 ngày sau lần thứ hai, 90 ngày sau lần thứ ba.",
          "Tối đa 4 lần trong 12 tháng, tính riêng từng bài thi; mỗi lần thi trả lệ phí.",
        ],
      },
      {
        title: "Gia hạn",
        items: [
          "Chứng chỉ có hiệu lực 12 tháng.",
          "Gia hạn đúng hạn bằng một bài đánh giá miễn phí, không giám thị, trên Partner Academy. Để hết hạn thì phải thi lại toàn bộ với lệ phí đầy đủ.",
        ],
      },
      {
        title: "Hỗ trợ",
        items: [
          "certifications-support@anthropic.com: đăng nhập, hồ sơ thi, ưu đãi đối tác, bài thi không hiện trong tài khoản Pearson.",
          "Pearson: sự cố ngày thi, lịch thi, huỷ, hoàn tiền, điều chỉnh hỗ trợ đặc biệt, kết quả. Khiếu nại trong 14 ngày.",
        ],
      },
    ],
    simulation: [
      "Đề đầy đủ của Thi thử giống đề thật: 70 câu, 120 phút, 10 câu không tính điểm chọn ngẫu nhiên và chỉ lộ ra sau khi nộp.",
      "Câu được chia theo tỷ lệ 6 domain chính thức. Việc xếp từng câu vào domain là của app (exam guide không gắn câu nào vào domain).",
      "Điểm quy đổi trong app là ước tính: 70% số câu tính điểm được quy về mốc 720. Đề thật không công bố cách quy đổi.",
      "Ngân hàng câu có 86 câu sắp xếp thứ tự; exam guide chỉ nói trắc nghiệm theo tình huống, nên Đề đầy đủ và chế độ \"Như thi thật\" bỏ dạng này (vẫn có trong Luyện tập).",
      "Câu hỏi trong app là câu luyện tập, không phải câu của đề thật (nội dung đề thật được bảo mật theo NDA).",
    ],
  },
};
