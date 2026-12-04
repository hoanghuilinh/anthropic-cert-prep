import type { LessonDepth } from "../types.ts";

export const RELIABILITY: Record<string, LessonDepth> = {
  "reliability/reducing-hallucinations": {
    why: [
      "Claude tạo câu trả lời bằng cách dự đoán phần chữ phù hợp nhất với yêu cầu và bối cảnh. Khi bối cảnh thiếu thông tin, cơ chế đó vẫn có thể tạo ra một câu trả lời trôi chảy, nghe hợp lý, dù không có căn cứ. Vì thế độ trôi chảy và sự tự tin của câu chữ không nói lên điều gì về độ đúng.",
      "Ba cách hiệu quả nhất đều nhắm vào nguồn: giới hạn câu trả lời trong tài liệu được cung cấp, yêu cầu trích đoạn làm bằng chứng, và cho phép Claude nói \"không có trong tài liệu\". Trích dẫn buộc mỗi ý phải gắn với một đoạn có thật, nên ý nào không gắn được sẽ lộ ra.",
      "Claude không truy cập được trang cần đăng nhập công ty hay tài liệu chưa được đưa vào. Nếu vẫn nhận được \"bản tóm tắt\" của những thứ đó, phần lớn khả năng là nội dung được suy đoán.",
    ],
    contrasts: [
      {
        situation: "Một nhóm hỗ trợ dùng Project chứa sổ tay sản phẩm để trả lời khách; đôi khi câu trả lời có tính năng sản phẩm không hề tồn tại.",
        wrong: "Thêm vào instructions câu \"tuyệt đối không được sai\".",
        right: "Ghi trong instructions: chỉ trả lời từ sổ tay, trích đoạn liên quan, nếu sổ tay không có thì nói rõ và chuyển cho nhân viên hỗ trợ.",
      },
      {
        situation: "Bản nháp báo cáo có một nghiên cứu được trích dẫn với tên tác giả và năm, nhưng không tìm thấy ở bất kỳ đâu.",
        wrong: "Giữ lại vì trích dẫn trông rất chuyên nghiệp.",
        right: "Coi là dấu hiệu hallucination: bỏ nhận định đó hoặc tìm nguồn thật thay thế, rồi kiểm tra các trích dẫn khác trong bản nháp.",
      },
    ],
    trapNotes: [
      { trap: "Đáp án ra lệnh tuyệt đối: \"never make mistakes\", \"always be accurate\".", spot: "Lệnh không kèm cơ chế (nguồn, trích dẫn, quyền nói không biết) thì không thay đổi kết quả." },
      { trap: "Đáp án khuyến khích lấp chỗ trống bằng kiến thức chung.", spot: "Đề yêu cầu \"chỉ dựa trên tài liệu\": bất kỳ gợi ý \"bổ sung từ hiểu biết chung\" nào đều đi ngược yêu cầu." },
      { trap: "Chọn giọng văn tự tin hoặc cấu trúc đẹp làm dấu hiệu đáng tin.", spot: "Khi đề hỏi \"dấu hiệu nội dung bịa\", hãy tìm nguồn không tồn tại và số liệu tự mâu thuẫn, không phải văn phong." },
    ],
    confusions: [
      { with: "Lỗi lập luận", diff: "Hallucination là thông tin không có căn cứ (bịa nguồn, bịa số). Lỗi lập luận là suy ra kết luận sai từ thông tin đúng; cả hai đều cần người kiểm tra, nhưng cách phát hiện khác nhau." },
      { with: "Thông tin lỗi thời", diff: "Thông tin cũ từng đúng nhưng nay đã đổi; cách xử lý là tìm nguồn mới nhất. Hallucination là thông tin không có nguồn ngay từ đầu." },
    ],
    checklist: [
      "Câu trả lời có giới hạn trong tài liệu được cung cấp không?",
      "Mỗi ý quan trọng có trích đoạn hoặc vị trí trong nguồn không?",
      "Claude có được phép nói \"không có trong tài liệu\" không?",
      "Có trích dẫn nào không tìm thấy, hay số nào tự mâu thuẫn không?",
    ],
  },
  "reliability/verify-against-source": {
    why: [
      "Kiểm tra lại bằng cách hỏi chính Claude không độc lập: cùng một hệ thống tạo ra lỗi cũng có thể xác nhận lỗi đó. Chỉ có nguồn gốc (tài liệu, dữ liệu, trang chính thức) mới là căn cứ độc lập.",
      "Không thể kiểm tra mọi chữ, nên cần xác định trước điều gì người đọc sẽ dựa vào: con số, ngày, cam kết, trích dẫn. Tập trung kiểm tra những điểm đó cho hiệu quả cao nhất.",
      "Lỗi bỏ sót khó thấy hơn lỗi sai: đọc bản tóm tắt bạn chỉ thấy những gì có trong đó. Checklist lập từ tài liệu gốc đảo ngược hướng kiểm tra, từ nguồn sang bản tóm tắt, nên mục nào thiếu sẽ lộ ra.",
    ],
    contrasts: [
      {
        situation: "Claude tóm tắt hợp đồng thuê 30 trang thành danh sách nghĩa vụ; quản lý văn phòng cần dựa vào đó để lên kế hoạch.",
        wrong: "Hỏi Claude \"danh sách đã đủ chưa?\" và tin câu trả lời.",
        right: "Yêu cầu số điều khoản và trích ngắn cho từng nghĩa vụ, rồi mở hợp đồng đối chiếu, và rà mục lục hợp đồng để tìm điều khoản bị bỏ sót.",
      },
      {
        situation: "Bản dịch 12 phần của sổ tay thiết bị có một phần thêm chu kỳ bảo trì không có trong bản gốc.",
        wrong: "Bỏ toàn bộ bản dịch và làm lại từ đầu.",
        right: "Sửa phần đó theo bản gốc, giữ các phần đã sát nghĩa, và kiểm tra thêm những phần có số liệu kỹ thuật.",
      },
    ],
    trapNotes: [
      { trap: "Tự kiểm tra: hỏi lại Claude, chạy lại xem kết quả có giống không.", spot: "Mọi phương án không mở nguồn gốc đều là \"ai-self-check\"; loại khi đề yêu cầu xác minh." },
      { trap: "Sửa đúng lỗi đã thấy rồi duyệt luôn.", spot: "Đề có \"nghi còn lỗi khác\" hoặc \"mục bắt buộc\": đáp án đúng có kiểm tra có hệ thống (checklist)." },
      { trap: "Phản ứng quá mức: bỏ hết vì một lỗi.", spot: "Khi phần lớn đã khớp nguồn, đáp án tương xứng là xử lý đúng chỗ sai." },
      { trap: "Tin nguồn chính thức mà không xem ngày.", spot: "Đề có năm cũ hoặc chữ \"hiện hành\": kiểm tra nguồn còn hiệu lực." },
    ],
    confusions: [
      { with: "Đọc soát (proofreading)", diff: "Đọc soát tìm lỗi chữ, lỗi trình bày. Kiểm chứng là so nội dung với nguồn gốc; một văn bản không có lỗi chính tả vẫn có thể sai sự thật." },
    ],
    checklist: [
      "Đã liệt kê các con số, ngày, cam kết, trích dẫn quan trọng chưa?",
      "Mỗi điểm đã đối chiếu với nguồn gốc (không phải với Claude) chưa?",
      "Với tài liệu bắt buộc đủ mục, đã có checklist từ tài liệu gốc chưa?",
      "Nguồn có còn hiệu lực không?",
    ],
  },
  "reliability/leading-questions": {
    why: [
      "Claude được xây để hữu ích và làm theo yêu cầu. Khi câu hỏi đã chứa sẵn kết luận, cách hữu ích nhất theo nghĩa đen là đưa ra lý do ủng hộ kết luận đó. Kết quả nghe có vẻ là một phân tích, nhưng thực ra chỉ phản chiếu giả định của người hỏi.",
      "Câu hỏi trung lập tách việc thu thập bằng chứng khỏi việc kết luận: hỏi bằng chứng cả hai phía, theo những tiêu chí nào, và mức độ chắc chắn. Khi có dữ liệu (như phản hồi khách hàng), yêu cầu Claude đếm hoặc phân loại theo dữ liệu giúp câu trả lời bám vào thực tế.",
      "Hỏi Claude \"bạn có thiên vị không\" không giải quyết gốc rễ, vì câu trả lời ban đầu vẫn được xây trên câu hỏi lệch.",
    ],
    contrasts: [
      {
        situation: "Một product owner cần báo cáo trung thực về trang bảng giá mới, có 60 phản hồi khách hàng.",
        wrong: "\"Giải thích vì sao khách hàng yêu thích trang bảng giá mới.\"",
        right: "\"Phản hồi nói gì về trang bảng giá, cả tích cực lẫn tiêu cực? Mỗi chủ đề xuất hiện bao nhiêu lần? Trích vài phản hồi tiêu biểu.\"",
      },
      {
        situation: "Một giám đốc cần đánh giá công bằng giữa khoá đào tạo nội bộ và khoá của nhà cung cấp.",
        wrong: "\"Khoá nội bộ của mình rõ ràng tốt hơn đúng không? So sánh với khoá nhà cung cấp.\"",
        right: "\"So sánh hai khoá theo chi phí, nội dung, thời lượng, kết quả học viên; nêu điểm mạnh và điểm yếu của từng khoá.\"",
      },
    ],
    trapNotes: [
      { trap: "Xin thêm lý do cho cùng một kết luận.", spot: "Số lượng lý do không làm phân tích cân bằng hơn; vẫn một phía." },
      { trap: "Để Claude tự đánh giá mình có thiên vị không.", spot: "Đó là tự xác nhận; đáp án đúng thay đổi chính câu hỏi." },
      { trap: "Sửa giọng văn của câu hỏi cho trang trọng.", spot: "Vấn đề là giả định trong câu hỏi, không phải văn phong." },
    ],
    confusions: [
      { with: "Hallucination", diff: "Câu hỏi dẫn dắt có thể cho ra lý do có thật nhưng chọn lọc một phía; hallucination là thông tin không có căn cứ. Câu trả lời một chiều vẫn có thể gồm toàn dữ kiện đúng." },
    ],
    checklist: [
      "Câu hỏi có chứa sẵn kết luận không?",
      "Đã nêu tiêu chí so sánh chưa?",
      "Đã yêu cầu cả điểm mạnh và điểm yếu chưa?",
      "Nếu có dữ liệu, câu trả lời có bám vào dữ liệu (đếm, trích) không?",
    ],
  },
  "reliability/testing-prompts": {
    why: [
      "Một prompt chạy tốt trên vài ví dụ dễ chưa cho biết gì về những ca khó trong thực tế. Lỗi thường nằm ở ca mơ hồ, ca nhiều vấn đề, ca thiếu thông tin. Bộ kiểm thử có những ca đó giúp phát hiện điểm yếu trước khi người dùng thật gặp phải.",
      "Tiêu chí phải viết trước khi chạy. Nếu xem kết quả rồi mới quyết định thế nào là tốt, ta dễ chấp nhận kết quả đang có. Tiêu chí rõ ràng còn cho phép so sánh công bằng giữa prompt cũ và prompt mới.",
      "Khi thay một prompt đang chạy tốt, rủi ro lớn nhất là làm hỏng những ca trước đây vẫn ổn. Chạy cả hai phiên bản trên cùng bộ kiểm thử cho thấy thay đổi có làm giảm chất lượng ở đâu không.",
    ],
    contrasts: [
      {
        situation: "Một trưởng nhóm viết prompt tóm tắt ticket, mới thử trên hai ticket dễ, định cho cả nhóm dùng từ tháng sau.",
        wrong: "Triển khai luôn và thu thập phàn nàn sau.",
        right: "Gom khoảng hai mươi ticket thật, có cả ca mơ hồ và nhiều vấn đề, ghi tiêu chí bản tóm tắt đạt, chạy prompt trên toàn bộ rồi mới triển khai.",
      },
      {
        situation: "Một thành viên muốn viết lại prompt bot hỗ trợ cho thân thiện hơn.",
        wrong: "Thử prompt mới trên một ví dụ nhóm thích rồi thay luôn.",
        right: "Chạy prompt cũ và mới trên cùng bộ ví dụ đại diện, so sánh theo tiêu chí đã định, rồi mới quyết định.",
      },
    ],
    trapNotes: [
      { trap: "Chỉ dùng ví dụ prompt đã làm tốt.", spot: "Từ \"only\" kèm \"already handles well\": bộ kiểm thử như vậy không phát hiện được gì." },
      { trap: "Để Claude tự chấm mà không có tiêu chí.", spot: "Không có tiêu chí thì không đo được; đáp án đúng luôn có tiêu chí viết trước." },
      { trap: "Chạy một lần rồi không cập nhật.", spot: "Bộ kiểm thử tốt được bổ sung khi gặp ca mới." },
    ],
    confusions: [
      { with: "Kiểm chứng một bản nháp", diff: "Kiểm chứng xem một kết quả cụ thể có đúng với nguồn không. Kiểm thử prompt xem một cách làm có cho kết quả tốt ổn định trên nhiều đầu vào không." },
    ],
    checklist: [
      "Có ví dụ thật, đa dạng, có ca khó không?",
      "Tiêu chí đạt đã viết trước khi chạy chưa?",
      "Đã so sánh với phiên bản cũ trên cùng bộ chưa?",
      "Có kế hoạch bổ sung ca mới khi gặp lỗi không?",
    ],
  },
};
