import type { LessonDepth } from "../types.ts";

export const PROMPTING: Record<string, LessonDepth> = {
  "prompting/audience-and-context": {
    why: [
      "Claude không biết những gì bạn không nói ra: ai sẽ đọc, họ biết gì sẵn, kết quả dùng để làm gì. Khi thiếu các thông tin đó, Claude chọn mức \"trung bình an toàn\", nên kết quả thường chung chung hoặc lệch người đọc.",
      "Mỗi mẩu bối cảnh thu hẹp khoảng lựa chọn: \"cho trẻ 10 tuổi\" quyết định từ vựng, \"năm phút trước cuộc họp\" quyết định độ dài, \"để ra quyết định\" quyết định thứ tự thông tin. Bối cảnh là cách rẻ nhất để có kết quả sát nhu cầu.",
      "Lời nhắc cảm tính (\"làm tốt hơn\", \"cố gắng\", viết hoa, thêm lời lịch sự) không mang thông tin mới, nên không thay đổi được hướng của câu trả lời.",
    ],
    contrasts: [
      {
        situation: "Một quản lý viết \"Lập kế hoạch đào tạo cho nhóm mới\" và nhận về kế hoạch rất chung chung.",
        wrong: "Gửi lại cùng câu đó kèm \"chi tiết hơn và tốt hơn\".",
        right: "Bổ sung vai trò của nhóm, trình độ hiện tại, kỹ năng cần có sau ba tháng, và định dạng mong muốn (bảng theo tuần, mục tiêu, cách kiểm tra tiến độ).",
      },
      {
        situation: "Một người viết chính sách hỏi \"Có góp ý gì không?\" và chỉ nhận lời khen.",
        wrong: "Hỏi lại \"Góp ý thật lòng đi\".",
        right: "Nêu mục tiêu công văn, người đọc, và xin vấn đề cụ thể về độ rõ, độ dài, giọng văn, mỗi vấn đề kèm cách sửa.",
      },
    ],
    trapNotes: [
      { trap: "Lặp lại cùng yêu cầu cho tới khi ra kết quả khác.", spot: "Prompt không đổi thì nguyên nhân không đổi; đáp án đúng luôn thêm thông tin." },
      { trap: "Xin dài và chi tiết hơn khi vấn đề là sai người đọc.", spot: "Đề nói \"quá khó / không hợp người đọc\": cần nêu đối tượng, không phải thêm độ dài." },
      { trap: "Đáp án chỉ thay đổi hình thức (lịch sự, in hoa, ngắn hơn).", spot: "Hỏi: đáp án này có thêm thông tin về người đọc hay mục đích không? Không thì loại." },
    ],
    confusions: [
      { with: "Few-shot", diff: "Bối cảnh nói cho Claude biết ai đọc và để làm gì; few-shot cho Claude thấy kết quả mẫu trông thế nào. Hai cách bổ sung cho nhau." },
    ],
    checklist: [
      "Đã nói ai sẽ đọc và họ biết gì sẵn chưa?",
      "Đã nói kết quả dùng để làm gì chưa?",
      "Đã nêu tiêu chí thế nào là tốt chưa?",
      "Có ràng buộc nào (độ dài, thời gian đọc, giọng văn) cần nêu không?",
    ],
  },
  "prompting/structure-and-format": {
    why: [
      "Khi một câu yêu cầu gộp nhiều phần trong một dòng văn xuôi, phần đầu thường được chú ý nhiều nhất và phần sau dễ bị bỏ sót. Đánh số từng phần, hoặc đưa một khung trả lời, biến yêu cầu ngầm thành danh sách rõ ràng để Claude làm đủ.",
      "Định dạng nên phục vụ cách người đọc dùng kết quả: so sánh nhiều lựa chọn theo nhiều tiêu chí thì bảng giúp nhìn ngang dọc; người bận cần quyết định thì gạch đầu dòng ngắn, quyết định lên đầu. Ràng buộc đo được (90 ký tự, năm gạch đầu dòng) dễ đáp ứng hơn tính từ mơ hồ (ngắn gọn).",
      "Khi dán email, hợp đồng hay nhiều tài liệu vào prompt, ranh giới giữa chỉ dẫn của bạn và nội dung được dán có thể mờ đi. XML tags có tên đặt ranh giới rõ ràng: nội dung trong thẻ là dữ liệu, chỉ dẫn nằm ngoài thẻ. Cách này cũng giảm rủi ro một câu lệnh nằm trong nội dung bị làm theo.",
    ],
    contrasts: [
      {
        situation: "Prompt xin \"tóm tắt khảo sát, ba phàn nàn hàng đầu, và một hành động đề xuất\"; Claude chỉ trả phần tóm tắt.",
        wrong: "Thêm \"hãy kỹ lưỡng hơn\" vào cuối prompt.",
        right: "Đánh số ba phần, mỗi phần một tiêu đề, kèm dàn ý câu trả lời mong muốn.",
      },
      {
        situation: "Một trợ lý pháp lý dán hợp đồng, chính sách và email khách vào một prompt; Claude nhầm văn bản nào nói gì.",
        wrong: "Dán lại theo thứ tự khác.",
        right: "Bọc từng văn bản trong thẻ <contract>, <policy>, <email> và gọi đúng tên thẻ trong phần chỉ dẫn.",
      },
    ],
    trapNotes: [
      { trap: "Lời nhắc chung (\"đọc kỹ\", \"đầy đủ\") thay cho cấu trúc.", spot: "Đề mô tả \"bỏ sót phần\" hoặc \"trộn lẫn\": đáp án đúng thay đổi cấu trúc prompt." },
      { trap: "Chọn định dạng không hợp mục đích (thêm văn xuôi khi cần so sánh).", spot: "Đề có \"khó thấy ai dẫn đầu ở từng tiêu chí\": bảng." },
      { trap: "Ràng buộc mơ hồ (\"ngắn gọn\") khi đề có con số cụ thể.", spot: "Đề nêu giới hạn đo được: đáp án đúng nêu đúng con số đó." },
    ],
    confusions: [
      { with: "Prompt chaining", diff: "Cấu trúc giúp một prompt trả đủ nhiều phần; prompt chaining tách thành nhiều prompt khi các bước khác nhau về bản chất hoặc cần kiểm tra giữa chừng." },
      { with: "Prompt injection", diff: "XML tags là cách tổ chức prompt; prompt injection là rủi ro khi nội dung bên ngoài chứa câu lệnh. Thẻ giúp giảm rủi ro đó nhưng vẫn cần xem lại kết quả." },
    ],
    checklist: [
      "Yêu cầu nhiều phần đã được đánh số hoặc có khung trả lời chưa?",
      "Định dạng có hợp cách người đọc dùng kết quả không (bảng, gạch đầu dòng)?",
      "Ràng buộc đã cụ thể, đo được chưa?",
      "Nội dung dán vào đã được bọc trong thẻ có tên chưa?",
    ],
  },
  "prompting/few-shot-examples": {
    why: [
      "Mô tả định dạng bằng lời luôn để lại khoảng trống: \"ngắn gọn\", \"chuyên nghiệp\", \"theo giọng thương hiệu\" mỗi người hiểu một kiểu. Một ví dụ mẫu lấp những khoảng trống đó cùng lúc: độ dài, cấu trúc câu, cách xưng hô, mức chi tiết đều hiện ra cụ thể.",
      "Claude rất giỏi nhận ra khuôn mẫu từ ví dụ, nên chỉ một hai mẫu đã đủ kéo kết quả về cùng một bố cục. Kết hợp ví dụ với mô tả các phần bắt buộc giúp Claude biết phần nào phải giữ nguyên, phần nào thay đổi theo nội dung.",
      "Chính vì Claude bám ví dụ, ví dụ phải là mẫu chuẩn đã duyệt. Ví dụ có lỗi sẽ bị nhân bản. Và khi bạn cần ý tưởng thật đa dạng, quá nhiều ví dụ giống nhau có thể khiến kết quả na ná ví dụ.",
    ],
    contrasts: [
      {
        situation: "Bản tóm tắt chiến dịch hằng tuần lần nào cũng một cấu trúc, không dán được vào mẫu báo cáo.",
        wrong: "Nhắc \"lần sau nhất quán hơn\" hoặc đổi sang model khác mỗi lần.",
        right: "Đưa một bản tóm tắt mẫu đã duyệt và liệt kê các phần bắt buộc theo đúng thứ tự.",
      },
      {
        situation: "Một nhân viên marketing muốn mô tả sản phẩm đúng giọng cửa hàng.",
        wrong: "Viết một đoạn dài mô tả giọng văn \"thân thiện nhưng chuyên nghiệp, trẻ trung nhưng tinh tế\".",
        right: "Dán hai mô tả hoàn chỉnh đã được duyệt và yêu cầu viết các mô tả tiếp theo theo cùng phong cách.",
      },
    ],
    trapNotes: [
      { trap: "Nhầm tên kỹ thuật: gọi việc đưa ví dụ là prompt chaining hay retrieval.", spot: "Đưa ví dụ mẫu = few-shot. Nối bước = chaining. Lấy đoạn tài liệu = retrieval." },
      { trap: "Sửa sự thiếu nhất quán bằng cách đổi model hoặc rút ngắn prompt.", spot: "Vấn đề là thiếu đặc tả định dạng; đổi model là sửa sai tầng." },
      { trap: "Dùng ví dụ chưa duyệt hoặc có lỗi.", spot: "Đáp án đúng thường nói \"approved example\" (mẫu đã duyệt)." },
    ],
    confusions: [
      { with: "Template (khung đầu ra)", diff: "Template là khung trống chỉ ra các phần cần có; few-shot là ví dụ đã điền đầy đủ cho thấy kết quả hoàn chỉnh. Có thể dùng cả hai." },
      { with: "Project knowledge", diff: "Đặt ví dụ mẫu vào Project knowledge giúp dùng lại ở mọi chat; few-shot là kỹ thuật, Project là nơi lưu." },
    ],
    checklist: [
      "Kết quả có cần cùng định dạng hoặc giọng văn mỗi lần không?",
      "Ví dụ đã là mẫu chuẩn, đã duyệt chưa?",
      "Đã nêu phần nào bắt buộc giữ, phần nào thay đổi theo nội dung chưa?",
      "Nếu cần ý tưởng đa dạng, có nên bớt ví dụ không?",
    ],
  },
  "prompting/iterative-refinement": {
    why: [
      "Sửa một chỗ mỗi lần cho bạn biết thay đổi nào có tác dụng. Viết lại toàn bộ prompt cùng lúc có thể sửa được lỗi này nhưng làm hỏng những phần trước đó đang tốt, và bạn không biết vì sao.",
      "Trong một cuộc chat dài, phần đầu cuộc trò chuyện có ít ảnh hưởng hơn so với các tin nhắn gần đây. Một ràng buộc nêu từ tin nhắn đầu (giới hạn số từ, câu miễn trừ) có thể bị lấn át bởi nhiều vòng góp ý sau. Nhắc lại ràng buộc đó cùng những gì đã thống nhất trong một tin nhắn giúp giữ cả hai.",
      "Với prompt dùng lại nhiều lần, thứ tự hợp lý là: rõ nhiệm vụ và người đọc trước, thêm ví dụ và định dạng, thử trên dữ liệu thật, rồi chỉnh theo kết quả. Chỉnh trước khi thử là đoán; thử khi prompt còn thiếu phần cốt lõi thì kết quả thử ít giá trị.",
    ],
    contrasts: [
      {
        situation: "Sau năm vòng góp ý, thông cáo báo chí đã đúng giọng nhưng dài 450 từ dù yêu cầu ban đầu là 200 từ.",
        wrong: "Viết prompt hoàn toàn mới, bỏ các góp ý về giọng văn.",
        right: "Nhắc lại giới hạn 200 từ cùng các yêu cầu về giọng văn đã thống nhất, trong một tin nhắn.",
      },
      {
        situation: "Một prompt soạn email theo dõi cho kết quả gần đúng nhưng luôn thiếu bước tiếp theo cho khách.",
        wrong: "Thay đổi cùng lúc giọng văn, độ dài, định dạng và thêm yêu cầu bước tiếp theo.",
        right: "Chỉ thêm yêu cầu \"kết thúc bằng một bước tiếp theo cụ thể\", chạy lại trên cùng ghi chú, so sánh kết quả.",
      },
    ],
    trapNotes: [
      { trap: "\"Bắt đầu lại từ đầu\".", spot: "Đề nói phần lớn đã tốt: đáp án làm mất thành quả là change-everything." },
      { trap: "Tự sửa tay sau khi đăng, hoặc bỏ qua ràng buộc vì \"phần kia quan trọng hơn\".", spot: "Ràng buộc bắt buộc của nhiệm vụ không được hy sinh." },
      { trap: "Câu hỏi thứ tự xếp \"chỉnh\" trước \"thử\".", spot: "Không thể biết cần chỉnh gì khi chưa thử." },
    ],
    confusions: [
      { with: "Kiểm thử prompt", diff: "Sửa dần là quá trình cải thiện; kiểm thử với evaluation set là cách đo xem bản cải thiện có thật sự tốt hơn trên nhiều đầu vào không." },
    ],
    checklist: [
      "Đã xác định chính xác khoảng cách giữa kết quả và mong muốn chưa?",
      "Lần sửa này chỉ thay đổi một điều chính chưa?",
      "Ràng buộc từ đầu cuộc chat còn được giữ không? Nếu không, nhắc lại kèm thành quả.",
      "Đã chạy lại trên cùng đầu vào để so sánh chưa?",
    ],
  },
  "prompting/prompt-chaining": {
    why: [
      "Một prompt gánh nhiều nhiệm vụ khác nhau (đọc, rút ý, viết) buộc Claude cân nhiều mục tiêu cùng lúc; chất lượng từng phần dễ dao động. Tách thành chuỗi bước giúp mỗi lượt chỉ tập trung một việc.",
      "Lợi ích lớn nhất là điểm kiểm tra giữa các bước: bạn xem danh sách đầu việc trước khi soạn email, xem dàn ý trước khi viết bản nháp. Lỗi được bắt sớm và chỉ cần sửa bước có vấn đề.",
      "Chia nhỏ có giới hạn. Khi các phần liên quan chặt chẽ bị tách quá vụn, mỗi phần thiếu bối cảnh của phần kia, và bản ghép lại rời rạc. Gom các ý liên quan vào cùng một bước; phần tóm tắt tổng hợp luôn làm sau cùng, từ các phần đã kiểm tra.",
    ],
    contrasts: [
      {
        situation: "Một prompt vừa đọc biên bản họp dài, vừa rút đầu việc, vừa soạn email cho từng người; kết quả thất thường.",
        wrong: "Thêm chữ \"cẩn thận\" vào prompt duy nhất.",
        right: "Prompt 1 rút đầu việc kèm người phụ trách; kiểm tra danh sách; prompt 2 soạn email từ danh sách đã kiểm tra.",
      },
      {
        situation: "Một cố vấn chia đề xuất tài trợ thành 18 prompt nhỏ; bản ghép rời rạc, bằng chứng và hệ quả nằm ở các phần khác nhau.",
        wrong: "Chia nhỏ hơn nữa cho từng đoạn văn.",
        right: "Gom các nhiệm vụ liên quan thành ít phần hơn, mỗi phần giữ bằng chứng và hệ quả của nó cùng nhau.",
      },
    ],
    trapNotes: [
      { trap: "Kỳ vọng sai: chaining \"bảo đảm không lỗi\", \"luôn nhanh hơn\", \"không cần người xem lại\".", spot: "Từ tuyệt đối trong lợi ích là dấu hiệu đáp án sai." },
      { trap: "Câu hỏi thứ tự đặt phần tóm tắt lên đầu hoặc trước bước kiểm tra.", spot: "Tóm tắt dựa trên các phần đã kiểm tra, nên luôn ở cuối." },
      { trap: "Chia vụn được coi là luôn tốt.", spot: "Đề mô tả \"rời rạc\", \"thiếu liên kết\": đáp án đúng gom lại." },
    ],
    confusions: [
      { with: "Cấu trúc trong một prompt", diff: "Đánh số các phần trong một prompt đủ khi các phần cùng loại và ngắn. Chaining cần khi các bước khác bản chất hoặc cần kiểm tra giữa chừng." },
    ],
    checklist: [
      "Prompt hiện tại có gánh nhiều nhiệm vụ khác bản chất không?",
      "Mỗi bước có đầu ra rõ ràng để kiểm tra không?",
      "Có phần nào bị chia quá vụn, mất liên kết không?",
      "Phần tổng hợp có được làm sau cùng từ các phần đã kiểm tra không?",
    ],
  },
  "prompting/brainstorming": {
    why: [
      "Khi được hỏi một ý tưởng hay vài ý tưởng, Claude có xu hướng đưa ra những phương án phổ biến, an toàn nhất, vì đó là những gì hợp lý nhất với yêu cầu hẹp. Muốn ra khỏi vùng quen thuộc, cần mở rộng không gian lựa chọn.",
      "Xin số lượng lớn và chia theo nhiều góc (đối tác, trải nghiệm, cộng đồng, công nghệ...) buộc kết quả trải rộng. Các ý lạ thường xuất hiện ở nửa sau danh sách hoặc ở những góc ít hiển nhiên.",
      "Nghĩ ý tưởng và chọn lọc là hai việc khác nhau. Áp tiêu chí ngân sách, khả thi ngay từ đầu bóp nghẹt ý mới; áp sau khi đã có danh sách giúp vừa có ý lạ vừa giữ được tính thực tế. Giới hạn số từ hay số ý vốn hợp với tóm tắt lại phản tác dụng với brainstorm.",
    ],
    contrasts: [
      {
        situation: "Claude cứ gợi ý ba ý tưởng quen thuộc cho chương trình khách hàng thân thiết.",
        wrong: "Xin \"một ý tốt nhất\" hoặc giới hạn ba gạch đầu dòng cho gọn.",
        right: "Xin hai mươi ý chia theo góc hợp tác, trải nghiệm, cộng đồng; sau đó mới lọc theo ngân sách và khả thi.",
      },
      {
        situation: "Một chuyên viên dùng cùng một khung prompt (vai trò, nhiệm vụ, giới hạn 150 từ) cho cả tóm tắt lẫn brainstorm; brainstorm luôn ra danh sách ngắn, an toàn.",
        wrong: "Giữ nguyên khung và thêm \"hãy sáng tạo\".",
        right: "Bỏ giới hạn số từ khi brainstorm, xin nhiều ý đa dạng, đánh giá sau khi đã có danh sách.",
      },
    ],
    trapNotes: [
      { trap: "Thu hẹp: \"chỉ một ý tốt nhất\", \"tối đa ba ý\".", spot: "Đề muốn đa dạng mà đáp án giảm số lượng là sai." },
      { trap: "Lọc sớm: \"bỏ mọi ý nghe lạ\".", spot: "Loại ý lạ trước khi có danh sách làm mất chính thứ cần tìm." },
      { trap: "Chỉ thêm tính từ \"sáng tạo\" mà không đổi cấu trúc yêu cầu.", spot: "Đáp án đúng thay đổi số lượng, góc nhìn, hoặc thứ tự nghĩ – lọc." },
    ],
    confusions: [
      { with: "Few-shot", diff: "Ví dụ mẫu giúp nhất quán nhưng có thể kéo ý tưởng về gần ví dụ; khi brainstorm, ít ví dụ hoặc không ví dụ thường cho kết quả đa dạng hơn." },
    ],
    checklist: [
      "Đã xin số lượng lớn chưa?",
      "Đã chia theo nhiều góc nhìn chưa?",
      "Đã bỏ các giới hạn chỉ hợp với tóm tắt chưa?",
      "Tiêu chí chọn lọc có được áp sau khi đã có danh sách không?",
    ],
  },
};
