export interface GlossaryTerm {
  /** Thuật ngữ tiếng Anh, giữ nguyên trong đề. */
  term: string;
  /** Các cách viết khác cũng được nhận diện (số nhiều, biến thể). */
  aliases?: string[];
  /** Định nghĩa ngắn bằng tiếng Việt cho tooltip. */
  vi: string;
}

export const GLOSSARY: GlossaryTerm[] = [
  { term: "prompt", aliases: ["prompts"], vi: "Nội dung chỉ dẫn và dữ liệu bạn gửi cho model." },
  { term: "system prompt", vi: "Phần chỉ dẫn đặt vai trò, quy tắc chung cho cả cuộc hội thoại, tách khỏi tin nhắn người dùng." },
  { term: "prompt chaining", vi: "Tách một nhiệm vụ lớn thành nhiều prompt nối tiếp, kết quả bước trước là đầu vào bước sau." },
  { term: "few-shot", aliases: ["few-shot prompting"], vi: "Đưa vài ví dụ mẫu vào prompt để model bắt chước định dạng hoặc cách làm." },
  { term: "tool use", vi: "Cơ chế cho model yêu cầu gọi công cụ do bạn định nghĩa; ứng dụng của bạn chạy công cụ và trả kết quả về." },
  { term: "tool result", vi: "Kết quả chạy công cụ mà ứng dụng gửi lại cho model sau một yêu cầu tool use." },
  { term: "hallucination", vi: "Khi model đưa ra thông tin nghe hợp lý nhưng sai hoặc không có trong nguồn." },
  { term: "context window", vi: "Giới hạn lượng nội dung (tính bằng token) model xử lý được trong một lần gọi." },
  { term: "context", vi: "Toàn bộ thông tin model nhìn thấy khi trả lời: chỉ dẫn, tài liệu, lịch sử hội thoại." },
  { term: "prompt caching", vi: "Lưu đệm phần đầu prompt lặp lại giữa các yêu cầu để giảm độ trễ và chi phí." },
  { term: "streaming", vi: "Trả kết quả dần dần ngay khi được sinh, thay vì đợi xong toàn bộ." },
  { term: "max tokens", vi: "Giới hạn số token tối đa của câu trả lời." },
  { term: "temperature", vi: "Tham số điều chỉnh độ ngẫu nhiên của đầu ra; thấp thì ổn định, cao thì đa dạng." },
  { term: "evaluation set", aliases: ["eval set", "evals"], vi: "Bộ trường hợp kiểm thử đại diện để đo chất lượng prompt hoặc model trước và sau thay đổi." },
  { term: "fine-tune", aliases: ["fine-tuning"], vi: "Huấn luyện thêm model trên dữ liệu riêng để thay đổi hành vi của nó." },
  { term: "retrieve", aliases: ["retrieval", "RAG"], vi: "Tìm và lấy các đoạn tài liệu liên quan để đưa vào prompt (Retrieval-Augmented Generation)." },
  { term: "production", vi: "Môi trường thật, nơi người dùng thật đang sử dụng hệ thống." },
];
