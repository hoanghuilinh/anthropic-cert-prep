import { S } from "./sources.ts";
import type { Lesson } from "./types.ts";

export const FEATURES: Lesson[] = [
  {
    slug: "features/research-vs-web-search",
    domain: "capability-selection",
    skills: ["capability-selection"],
    title: "Research, web search hay chat thường?",
    summary: "Chọn công cụ vừa đủ: một dữ kiện mới, một bản tổng hợp nhiều nguồn có trích dẫn, hay chỉ cần nội dung đã có.",
    keyPoints: [
      "Dữ liệu huấn luyện có mốc thời gian; thông tin mới (giá, quy định, sự kiện tuần này) cần công cụ tra cứu.",
      "Web search: tra nhanh một vài dữ kiện hiện tại, có link nguồn.",
      "Research (gói trả phí, cần bật web search): Claude chạy nhiều lượt tìm kiếm nối tiếp trên web và các connector đã bật (Gmail, Calendar, Drive...) rồi trả về báo cáo có trích dẫn; mất vài phút và tốn hạn mức hơn. Trên ứng dụng di động, Research chỉ tìm web, không dùng connector.",
      "Kể cả khi có trích dẫn, vẫn mở nguồn để kiểm tra chi tiết quan trọng; ưu tiên nguồn chính thức và còn hiệu lực.",
    ],
    whenToUse: [
      "Web search: giờ mở cửa hôm nay, tỷ giá, một thông báo mới.",
      "Research: so sánh quy định của nhiều nơi, tổng quan thị trường có trích dẫn.",
    ],
    whenNot: [
      "Viết lại, tóm tắt file đã tải lên, nghĩ ý tưởng: không cần tra cứu.",
      "Thông tin nội bộ (lịch, tài liệu công ty): dùng connector hoặc tải file lên; web search không thấy được dữ liệu nội bộ.",
    ],
    example: {
      situation: "Một cố vấn cần tổng quan có trích dẫn về quy định tái chế mới ở sáu quốc gia cho buổi họp ngày mai.",
      approach: "Dùng Research, rồi mở các nguồn được dẫn để kiểm tra ngày hiệu lực và nội dung chính trước khi trình bày.",
    },
    traps: [
      "Chạy Research cho một câu tra nhanh: quá mức cần thiết.",
      "Tin nguồn chỉ vì \"Claude tìm thấy trên web\" hoặc vì là trang chính thức nhưng đã cũ.",
      "Chạy lại Research rồi chọn bản \"trông chỉn chu hơn\" thay vì đối chiếu nguồn.",
    ],
    recap: [
      "Một dữ kiện mới: web search. Nhiều nguồn + trích dẫn: Research.",
      "Nội dung đã có hoặc việc viết: không cần tra cứu.",
      "Có trích dẫn vẫn phải mở nguồn kiểm tra điều quan trọng.",
    ],
    terms: ["research", "web-search", "citation", "training-data"],
    sources: [S.research, S.web, S.whenTools],
  },
  {
    slug: "features/connectors",
    domain: "config-knowledge",
    skills: ["connector-knowledge"],
    title: "Connector và MCP",
    summary: "Cho Claude dùng dữ liệu ở dịch vụ khác một cách có kiểm soát.",
    keyPoints: [
      "Connector cho Claude truy cập dữ liệu ở dịch vụ khác (ví dụ Google Drive, lịch, email) và có thể thao tác trên đó (tạo, sửa) để dùng trong cuộc chat.",
      "Claude kế thừa quyền của từng người ở dịch vụ gốc: thứ bạn không có quyền xem thì connector cũng không thấy. Trên gói Team, Enterprise, Owner bật connector cho tổ chức (mỗi người vẫn tự xác thực) và có thể giới hạn hành động: cho phép, cần duyệt, hoặc chặn.",
      "Tải tệp lên hay dùng connector: tệp tải lên là bản chụp tại thời điểm tải, hợp với tài liệu ổn định hoặc dùng một lần; connector (hoặc Google Doc thêm qua Drive vào Project riêng tư) lấy bản mới nhất, hợp với nguồn thay đổi thường xuyên. Chỉ chọn đúng tệp, thư mục việc cần để knowledge không nhiễu.",
      "MCP (Model Context Protocol) là chuẩn mở mà connector tuỳ chỉnh thường dựa vào; đây là kiến thức mở rộng cho người cài đặt, không phải trọng tâm thi.",
      "Kết nối công cụ mới cần theo quy trình duyệt tích hợp của tổ chức.",
    ],
    whenToUse: [
      "Tài liệu nội bộ nằm trên dịch vụ đã được duyệt và cần dùng thường xuyên.",
      "Cần dữ liệu thật như lịch họp để gợi ý thời gian.",
      "Hệ thống nội bộ chưa có connector: nhờ IT xây connector tuỳ chỉnh qua MCP.",
    ],
    whenNot: [
      "Công cụ chưa được tổ chức duyệt: chờ duyệt, đừng kết nối bằng tài khoản cá nhân.",
      "Thông tin công khai mới: web search hợp hơn.",
    ],
    example: {
      situation: "Một điều phối viên muốn bản cập nhật kết hợp ghi chú trên Google Drive của nhóm và thông báo mới của nhà cung cấp.",
      approach: "Bật connector Google Drive (đã duyệt) cho ghi chú nội bộ và web search cho thông báo công khai.",
    },
    traps: [
      "\"Connector bỏ qua mọi quyền\" hoặc \"sao chép toàn bộ dữ liệu công ty\": sai.",
      "Dùng tài khoản cá nhân để lách quy trình duyệt: vi phạm.",
      "Dùng web search để tìm dữ liệu nội bộ: dữ liệu đó không ở trên web.",
    ],
    recap: [
      "Dữ liệu ở dịch vụ khác: connector, theo quyền của người kết nối.",
      "Chưa có sẵn: connector tuỳ chỉnh qua MCP, có IT duyệt.",
      "Chưa duyệt thì chưa kết nối.",
    ],
    terms: ["connector", "mcp", "web-search"],
    sources: [S.connectors, S.gworkspace, S.mcp],
  },
  {
    slug: "features/code-execution-and-files",
    domain: "capability-selection",
    skills: ["capability-selection"],
    title: "Code execution, tạo file và tải file lên",
    summary: "Khi cần con số chính xác hoặc một file thật để dùng tiếp, hãy để Claude chạy code hoặc tạo file.",
    keyPoints: [
      "Với dữ liệu nhiều dòng, phép tính nên chạy bằng code execution thay vì để Claude đọc rồi tính nhẩm.",
      "Code execution cũng phù hợp để thống kê và vẽ biểu đồ từ file đã tải lên.",
      "Claude có thể tạo hoặc sửa file thật như bảng tính, tài liệu, slide; vẫn cần mở ra kiểm tra (ví dụ công thức).",
      "Trước khi tải file lên, kiểm tra file có gì, kể cả sheet và cột ẩn, và chỉ giữ dữ liệu cần.",
    ],
    whenToUse: [
      "Tổng, trung vị, tỷ lệ phần trăm trên file dữ liệu.",
      "Số liệu trong bản tóm tắt tự mâu thuẫn (ví dụ tổng phần trăm vượt 100%): tính lại từ dữ liệu gốc.",
      "Cần một bảng tính có công thức để đồng nghiệp chỉnh sửa.",
    ],
    whenNot: [
      "Việc viết, sửa giọng văn, giải thích khái niệm: không cần chạy code.",
      "Viết lại prompt nhiều lần để sửa phép tính: không hiệu quả bằng chạy code.",
    ],
    example: {
      situation: "Một chuyên viên cần tổng doanh thu chính xác theo vùng từ file 6.000 dòng cho slide trình hội đồng quản trị.",
      approach: "Yêu cầu Claude tính bằng code execution trên file và cho xem cách tính, rồi kiểm tra vài con số chính.",
    },
    traps: [
      "\"Ước lượng bằng cách đọc qua\" hoặc \"chỉ dán 100 dòng đầu\".",
      "\"Làm tròn để che sai số\" hoặc \"giảm đều cho tổng bằng 100%\".",
      "\"Hỏi Claude số có đúng không\" thay vì tính lại từ nguồn.",
    ],
    recap: [
      "Con số chính xác từ dữ liệu: code execution.",
      "Cần file thật: nhờ Claude tạo file, rồi kiểm tra.",
      "Trước khi tải lên: xem kỹ file, bỏ dữ liệu không cần.",
    ],
    terms: ["code-execution", "file-creation", "upload", "data-minimization"],
    sources: [S.files, S.upload],
  },
  {
    slug: "features/artifacts",
    domain: "output-quality",
    skills: ["output-adaptation"],
    title: "Artifact",
    summary: "Khi nào kết quả nên là một artifact thay vì văn bản trong chat.",
    keyPoints: [
      "Artifact là nội dung độc lập, đủ lớn (thường trên 15 dòng) mà bạn sẽ dùng lại hoặc đưa cho người khác: tài liệu, slide, bảng tính, dashboard, sơ đồ, công cụ nhỏ. Nó mở bên cạnh cuộc chat. Cần bật \"Create and edit files\" trong phần Capabilities của Settings.",
      "Bạn chỉnh artifact bằng cách nhắn Claude hoặc sửa trực tiếp (artifact từ template như tài liệu, slide), quay lại dùng sau, chia sẻ, hoặc xuất ra PowerPoint, PDF.",
      "Artifact là nơi hiển thị nội dung, không phải công cụ tìm thông tin mới hay nơi lưu thông tin về bạn.",
      "Chọn định dạng theo người đọc và kênh: trả lời ngắn ngay trong chat; artifact cho nội dung cần xem riêng, chỉnh nhiều lượt hay chia sẻ; dữ liệu có cấu trúc (bảng, CSV) khi cần đưa vào hệ thống khác; kết quả code execution khi phép tính phải chính xác; tệp Word, Excel, PowerPoint, PDF do Skill tạo khi cần tài liệu hoàn chỉnh.",
    ],
    whenToUse: [
      "Một trang tương tác như quiz, checklist, máy tính nhỏ.",
      "Tài liệu bạn muốn xem trước, chỉnh nhiều vòng và chia sẻ.",
    ],
    whenNot: [
      "Câu trả lời ngắn trong chat.",
      "Cần thông tin mới (dùng web search / Research) hoặc cần nhớ sở thích (dùng preferences / Memory).",
    ],
    example: {
      situation: "Một giảng viên muốn bài quiz một trang để xem trước, sửa qua vài lượt và gửi đồng nghiệp.",
      approach: "Nhờ Claude dựng quiz dưới dạng artifact, rồi góp ý từng chỗ cần sửa trong cuộc chat.",
    },
    traps: [
      "Chọn Memory hoặc Research cho việc tạo nội dung tương tác.",
      "Nghĩ artifact tự tìm thông tin mới.",
    ],
    recap: [
      "Nội dung độc lập, xem trước, tương tác, chia sẻ: artifact.",
      "Artifact hiển thị nội dung; không tra cứu, không ghi nhớ.",
    ],
    terms: ["artifact"],
    sources: [S.artifacts],
  },
];
