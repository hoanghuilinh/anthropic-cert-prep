import type { LessonDepth } from "../types.ts";

export const FEATURES: Record<string, LessonDepth> = {
  "features/research-vs-web-search": {
    why: [
      "Kiến thức sẵn có của Claude đến từ dữ liệu huấn luyện, vốn dừng ở một mốc thời gian. Mọi thứ xảy ra sau mốc đó, hoặc thay đổi thường xuyên (giá, tỷ giá, quy định), chỉ có thể biết qua công cụ tra cứu.",
      "Web search và Research khác nhau ở độ sâu. Web search tìm và đọc một số trang để trả lời câu hỏi cụ thể. Research chạy nhiều lượt tìm kiếm, đọc nhiều nguồn, đối chiếu rồi viết báo cáo có trích dẫn, nên mất thời gian hơn nhưng hợp với câu hỏi cần tổng hợp.",
      "Trích dẫn giúp kiểm tra nhanh, không thay thế việc kiểm tra. Một báo cáo có link nguồn bên cạnh mỗi nhận định vẫn có thể ghi sai ngày, sai con số hoặc dẫn một nguồn kém tin cậy hay đã cũ.",
    ],
    contrasts: [
      {
        situation: "Một quản lý văn phòng muốn biết giờ mở cửa hôm nay của một văn phòng dịch vụ công.",
        wrong: "Chạy một báo cáo Research về các văn phòng dịch vụ công trong thành phố.",
        right: "Bật web search, hỏi trực tiếp, rồi mở trang chính thức mà Claude dẫn để xác nhận.",
      },
      {
        situation: "Một kế toán viên nhận được hạn nộp thuế mới, nhưng nguồn dẫn là một blog cá nhân.",
        wrong: "Dùng ngày trong blog vì web search đã tìm ra.",
        right: "Yêu cầu Claude tìm thông báo chính thức của cơ quan thuế, rồi tự mở ra xác nhận trước khi gửi khách hàng.",
      },
    ],
    trapNotes: [
      { trap: "Dùng công cụ nặng cho câu hỏi nhẹ (Research cho một dữ kiện).", spot: "Đề có \"một\", \"nhanh\", \"hôm nay\": web search là vừa đủ." },
      { trap: "Hỏi thông tin mới khi không bật công cụ nào.", spot: "Chi tiết cụ thể về sự kiện gần đây mà không có nguồn là dấu hiệu không đáng tin." },
      { trap: "Tin trích dẫn mà không mở.", spot: "Đề có \"phát hiện một chỗ trích sai\": đáp án đúng đối chiếu các chi tiết quan trọng còn lại." },
    ],
    confusions: [
      { with: "Connector", diff: "Web search và Research tìm thông tin công khai trên web. Connector đọc dữ liệu riêng ở dịch vụ bạn được cấp quyền (kho tài liệu, lịch, email)." },
      { with: "Extended thinking", diff: "Extended thinking giúp suy luận kỹ hơn trên thông tin đã có; nó không lấy được thông tin mới." },
    ],
    checklist: [
      "Câu hỏi cần thông tin mới hay chỉ cần nội dung đã có?",
      "Một dữ kiện (web search) hay tổng hợp nhiều nguồn có trích dẫn (Research)?",
      "Nguồn được dẫn có chính thức và còn hiệu lực không?",
      "Đã mở nguồn kiểm tra những chi tiết quan trọng chưa?",
    ],
  },
  "features/connectors": {
    why: [
      "Mặc định Claude chỉ thấy những gì bạn đưa vào cuộc chat. Connector mở một kênh có kiểm soát tới dịch vụ khác, để Claude đọc đúng tài liệu, lịch hay email cần cho việc đang làm mà không phải sao chép thủ công.",
      "Connector hoạt động bằng tài khoản của người kết nối, nên phạm vi truy cập không vượt quá quyền của tài khoản đó; tổ chức có thể giới hạn connector nào được dùng. Đây là lý do việc kết nối công cụ mới cần theo quy trình duyệt của IT: mỗi connector là một đường dữ liệu mới ra khỏi hệ thống.",
      "MCP là chuẩn mở để xây các kết nối này. Khi một hệ thống nội bộ chưa có connector dựng sẵn, IT có thể xây connector tuỳ chỉnh theo MCP thay vì để nhân viên chép dữ liệu bằng tay.",
    ],
    contrasts: [
      {
        situation: "Một trợ lý cần gợi ý giờ họp tuần sau dựa trên lịch thật của sếp; connector lịch đã được công ty duyệt.",
        wrong: "Tải lên ảnh chụp lịch tháng trước, hoặc nhờ Claude đoán lịch.",
        right: "Bật connector lịch đã duyệt và cung cấp thời gian rảnh của khách hàng.",
      },
      {
        situation: "Một nhân viên tìm thấy công cụ quản lý dự án có connector, nhưng công cụ chưa có trong danh sách được duyệt.",
        wrong: "Kết nối bằng tài khoản cá nhân để dùng ngay.",
        right: "Đề nghị IT xem xét và chờ duyệt trước khi kết nối.",
      },
    ],
    trapNotes: [
      { trap: "Hiểu sai phạm vi: \"connector thấy toàn bộ dữ liệu công ty\".", spot: "Tìm cụm \"bypass permissions\", \"copies everything\": sai về cơ chế." },
      { trap: "Lách quy trình bằng tài khoản cá nhân hoặc chép tay hằng ngày.", spot: "Đề có \"chưa được duyệt\": mọi cách né quy trình đều sai." },
      { trap: "Dùng web search cho dữ liệu nội bộ.", spot: "Dữ liệu nội bộ không ở trên web công khai; cần connector hoặc tải file." },
    ],
    confusions: [
      { with: "Upload file", diff: "Upload đưa một bản sao file vào cuộc chat tại thời điểm đó. Connector đọc dữ liệu hiện tại từ dịch vụ gốc khi cần." },
      { with: "MCP và connector", diff: "Connector là kết nối bạn bật để dùng; MCP là chuẩn kỹ thuật mà nhiều connector (đặc biệt connector tuỳ chỉnh) được xây dựa trên." },
    ],
    checklist: [
      "Dữ liệu cần dùng nằm ở dịch vụ nào?",
      "Connector đó đã được tổ chức duyệt chưa?",
      "Tài khoản kết nối có đúng phạm vi quyền cần thiết không?",
      "Hệ thống nội bộ chưa có connector: đã nhờ IT xem xét connector tuỳ chỉnh (MCP) chưa?",
    ],
  },
  "features/code-execution-and-files": {
    why: [
      "Mô hình ngôn ngữ giỏi đọc hiểu và viết, nhưng tính toán trên hàng nghìn dòng bằng cách \"đọc rồi nhẩm\" dễ sai. Code execution chuyển phép tính sang chạy chương trình thật, nên kết quả chính xác và có thể xem lại cách tính.",
      "Khi một bản tóm tắt có số liệu tự mâu thuẫn (tổng phần trăm vượt 100%, tổng các phần không bằng tổng chung), cách sửa đáng tin là tính lại từ dữ liệu gốc. Đôi khi mâu thuẫn có lý do chính đáng (câu hỏi cho chọn nhiều đáp án), và chỉ dữ liệu gốc mới cho biết điều đó.",
      "Tạo file giúp kết quả dùng tiếp được ngay (bảng tính có công thức, tài liệu, slide). File vẫn là đầu ra của AI nên cần mở ra kiểm tra công thức và nội dung chính.",
    ],
    contrasts: [
      {
        situation: "Một chuyên viên cần tổng doanh thu theo vùng từ file 6.000 dòng cho slide trình hội đồng quản trị.",
        wrong: "Nhờ Claude đọc qua file rồi ước lượng, hoặc chỉ dán 100 dòng đầu cho nhanh.",
        right: "Yêu cầu tính bằng code execution trên toàn bộ file, xem cách tính, và kiểm tra vài con số chính.",
      },
      {
        situation: "Bản tóm tắt khảo sát cho tổng phần trăm năm lựa chọn là 112%.",
        wrong: "Giảm đều mọi con số cho tổng bằng 100%.",
        right: "Tính lại từng tỷ lệ từ file gốc bằng code, và kiểm tra câu hỏi có cho chọn nhiều đáp án không.",
      },
    ],
    trapNotes: [
      { trap: "Viết lại prompt nhiều lần để sửa phép tính.", spot: "Đề có \"đã viết lại prompt mà số vẫn sai\": đáp án là code execution, không phải prompt mới." },
      { trap: "Che lỗi: làm tròn, giảm đều, bỏ số liệu.", spot: "Mọi phương án làm số \"trông ổn\" mà không tính lại từ nguồn đều sai." },
      { trap: "Dùng code execution cho việc viết.", spot: "Sửa giọng văn, viết tiêu đề, giải thích khái niệm không cần chạy code." },
    ],
    confusions: [
      { with: "Artifact", diff: "Artifact hiển thị nội dung tương tác bên cạnh chat. File creation tạo file thật (bảng tính, tài liệu) để tải về và dùng ở ứng dụng khác." },
    ],
    checklist: [
      "Có phép tính trên nhiều dòng dữ liệu không? Có thì dùng code execution.",
      "Số liệu có tự mâu thuẫn không? Tính lại từ dữ liệu gốc.",
      "Cần file để người khác chỉnh tiếp không? Nhờ tạo file rồi kiểm tra.",
      "Trước khi tải lên: đã xem sheet, cột ẩn và bỏ dữ liệu không cần chưa?",
    ],
  },
  "features/artifacts": {
    why: [
      "Câu trả lời trong chat trôi đi theo cuộc trò chuyện, khó xem như một sản phẩm hoàn chỉnh. Artifact tách nội dung đáng giữ ra một khung riêng, nên bạn xem được toàn bộ, chỉnh từng phần qua tin nhắn tiếp theo mà không phải tìm lại trong lịch sử chat.",
      "Artifact phù hợp nhất với nội dung có hình hài riêng: một trang, một công cụ nhỏ, một tài liệu, một sơ đồ. Với nội dung tương tác (quiz, checklist bấm được, máy tính nhỏ), artifact còn cho phép dùng thử ngay.",
      "Artifact chỉ là nơi hiển thị và chỉnh nội dung Claude tạo. Nó không tự tra cứu thông tin mới và không lưu thông tin về bạn; những việc đó thuộc về web search, Research, Memory.",
    ],
    contrasts: [
      {
        situation: "Một giảng viên muốn bài quiz một trang để xem trước, sửa vài lượt và gửi đồng nghiệp.",
        wrong: "Nhận câu hỏi dạng văn bản trong chat rồi tự dàn trang trong email.",
        right: "Nhờ Claude dựng quiz dưới dạng artifact, góp ý từng chỗ cần sửa, rồi chia sẻ.",
      },
      {
        situation: "Một nhân viên chỉ hỏi định nghĩa ngắn của một thuật ngữ.",
        wrong: "Yêu cầu tạo artifact cho câu trả lời hai dòng.",
        right: "Hỏi trong chat thường; artifact không cần cho nội dung ngắn, dùng một lần.",
      },
    ],
    trapNotes: [
      { trap: "Chọn Memory hoặc Research cho việc tạo nội dung tương tác.", spot: "Đề có \"xem trước, tương tác, chỉnh qua tin nhắn, chia sẻ\": tín hiệu của artifact." },
      { trap: "Nghĩ artifact tự cập nhật thông tin mới.", spot: "Artifact không tra cứu; thông tin mới cần công cụ tìm kiếm." },
    ],
    confusions: [
      { with: "File creation", diff: "Artifact hiển thị bên cạnh chat và chỉnh qua hội thoại; file creation tạo file thật để tải về." },
      { with: "Project", diff: "Project chứa bối cảnh cho nhiều cuộc chat; artifact là một sản phẩm đầu ra trong một cuộc chat." },
    ],
    checklist: [
      "Nội dung có hình hài riêng (trang, công cụ, tài liệu) không?",
      "Có cần xem trước và chỉnh nhiều vòng không?",
      "Có cần chia sẻ cho người khác không?",
      "Nếu chỉ là câu trả lời ngắn, chat thường là đủ.",
    ],
  },
};
