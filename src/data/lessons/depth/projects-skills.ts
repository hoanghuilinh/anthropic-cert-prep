import type { LessonDepth } from "../types.ts";

export const PROJECTS_SKILLS: Record<string, LessonDepth> = {
  "projects-skills/what-are-projects": {
    why: [
      "Mỗi cuộc chat bắt đầu gần như trắng: Claude chỉ biết những gì nằm trong cuộc chat đó. Project giải quyết điều này bằng cách tự động đưa cùng một bộ instructions và tài liệu vào mọi cuộc chat mở bên trong nó. Vì đầu vào giống nhau mỗi lần, đầu ra nhất quán hơn, và bạn không phải dán lại bối cảnh.",
      "Lượng nội dung Claude xử lý trong một lần có giới hạn (context window). Khi Project chứa quá nhiều tài liệu, Project có thể chuyển sang retrieval: chỉ lấy những đoạn liên quan nhất với câu hỏi hiện tại. Điều này giúp chứa được nhiều tài liệu hơn, nhưng cũng có nghĩa là tài liệu trùng lặp, cũ hay đặt tên mơ hồ sẽ làm việc tìm đoạn đúng kém đi.",
      "Project tổ chức bối cảnh, không thay đổi cách Claude suy luận. Nó không làm Claude chính xác tuyệt đối, cũng không biến Claude thành công cụ tự chạy theo lịch hay tự gửi đi bất cứ thứ gì.",
    ],
    contrasts: [
      {
        situation: "Một nhóm viết mô tả sản phẩm mỗi tuần, lần nào cũng dán hướng dẫn thương hiệu dài 6 trang vào chat.",
        wrong: "Tiếp tục dán hướng dẫn vào từng chat, mỗi người tự chọn bản mình đang có.",
        right: "Đưa hướng dẫn thương hiệu hiện hành vào Project knowledge, viết instructions về giọng văn và định dạng, rồi mọi người mở chat trong Project đó.",
      },
      {
        situation: "Một nhân viên cần dịch một email cảm ơn duy nhất sang tiếng Nhật.",
        wrong: "Tạo Project mới, viết instructions, tải tài liệu tham chiếu trước khi dịch.",
        right: "Mở một chat thường và nêu rõ yêu cầu: người nhận, mức độ trang trọng, độ dài.",
      },
    ],
    trapNotes: [
      { trap: "Đáp án hứa hẹn quá mức: Project \"bảo đảm\" số liệu đúng, \"tự động gửi\" báo cáo.", spot: "Tìm động từ tuyệt đối (guarantee, always, automatically). Project chỉ cung cấp bối cảnh; không có tính năng nào bảo đảm đúng tuyệt đối." },
      { trap: "Dùng Project cho việc một lần, hoặc tạo Project cho từng ca nhỏ.", spot: "Đề nhấn mạnh \"một lần\", \"chỉ cần\", \"nhanh\": lựa chọn đơn giản nhất thường đúng." },
      { trap: "Nghĩ Project giúp Claude \"học\" tài liệu vĩnh viễn hoặc gộp các chat thành một cuộc trò chuyện dài.", spot: "Mỗi chat trong Project vẫn là một cuộc chat riêng; tài liệu chỉ được dùng làm bối cảnh khi trả lời." },
    ],
    confusions: [
      { with: "Skill", diff: "Project gom bối cảnh cho một mảng việc (tài liệu, hướng dẫn riêng). Skill đóng gói một quy trình dùng lại ở nhiều nơi, kể cả ngoài Project." },
      { with: "Memory", diff: "Memory nhớ thông tin về bạn giữa các cuộc chat. Project chứa tài liệu và hướng dẫn của một mảng việc, do bạn chủ động đưa vào." },
    ],
    checklist: [
      "Việc này có lặp lại không? Không thì dùng chat thường.",
      "Có tài liệu tham chiếu dùng chung cho mọi lần không? Có thì đưa vào Project knowledge.",
      "Đã viết instructions nêu người đọc, định dạng, quy tắc chưa?",
      "Tài liệu trong Project có bản cũ hoặc trùng lặp không?",
    ],
  },
  "projects-skills/project-instructions": {
    why: [
      "Instructions và knowledge được đưa vào mọi cuộc chat trong Project, nên một thông tin sai ở đó sẽ lặp lại ở mọi kết quả. Ngược lại, sửa một lần ở nguồn là sửa cho mọi lần sau. Đây là lý do đề thi luôn ưu tiên \"sửa tại nguồn\" thay vì \"sửa từng đầu ra\".",
      "Khi knowledge chứa hai phiên bản mâu thuẫn (giá năm ngoái và năm nay), Claude không có cách chắc chắn để biết bản nào là chuẩn. Kết quả có thể lúc lấy bản này, lúc lấy bản kia. Gỡ bản cũ và nói rõ bản chuẩn trong instructions loại bỏ sự mơ hồ đó.",
      "Nhắc lại yêu cầu mới ở đầu mỗi cuộc chat có tác dụng tạm thời, nhưng instructions cũ vẫn nằm đó và mâu thuẫn với lời nhắc. Kết quả phụ thuộc vào việc bạn có nhớ nhắc hay không.",
    ],
    contrasts: [
      {
        situation: "Phòng ban đổi tên sau tái cơ cấu, nhưng mọi bản nháp trong Project vẫn ký tên phòng ban cũ.",
        wrong: "Sau mỗi bản nháp, tự sửa dòng ký tên trước khi gửi.",
        right: "Sửa tên phòng ban trong Project instructions và mẫu trong knowledge, rồi chạy thử một bản nháp để xác nhận.",
      },
      {
        situation: "Knowledge có cả quy trình hoàn tiền cũ và mới; Claude trả lời lẫn lộn.",
        wrong: "Thêm một file thứ ba ghi \"dùng bản mới\".",
        right: "Gỡ quy trình cũ khỏi knowledge và ghi trong instructions rằng file quy trình mới là căn cứ duy nhất.",
      },
    ],
    trapNotes: [
      { trap: "\"Sửa tay từng bản sau khi Claude làm xong\".", spot: "Đề mô tả lỗi lặp lại ở mọi lần: đáp án chỉ xử lý đầu ra là partial fix." },
      { trap: "\"Nhắc Claude ở đầu mỗi cuộc chat\" hoặc \"mở chat ngoài Project\".", spot: "Cả hai bỏ qua nguyên nhân: instructions cũ vẫn còn, hoặc mất luôn bối cảnh dùng chung." },
      { trap: "Đáp án đúng bị \"thiếu bước thử\".", spot: "Khi có hai đáp án đều sửa instructions, ưu tiên đáp án có bước chạy thử để xác nhận." },
    ],
    confusions: [
      { with: "Personal preferences", diff: "Preferences áp dụng cho mọi cuộc chat của bạn; Project instructions chỉ áp dụng trong một Project. Yêu cầu riêng của một khách hàng thuộc về Project." },
      { with: "Góp ý trong chat", diff: "Góp ý trong một cuộc chat chỉ ảnh hưởng cuộc chat đó; sửa instructions ảnh hưởng mọi chat sau trong Project." },
    ],
    checklist: [
      "Lỗi có lặp lại ở nhiều lần không? Có thì sửa instructions hoặc knowledge.",
      "Knowledge có file cũ, file trùng, dữ liệu nhạy cảm không cần không?",
      "Instructions có nói rõ file nào là căn cứ chuẩn không?",
      "Đã chạy thử một việc thật sau khi sửa chưa?",
    ],
  },
  "projects-skills/shared-templates": {
    why: [
      "Mỗi bản sao Project là một nguồn sự thật riêng. Khi từng người sửa bản của mình, các bản trôi xa nhau dần, và kết quả gửi khách hàng trở nên không nhất quán. Một Project dùng chung đưa mọi người về cùng một bộ instructions và tài liệu.",
      "Mẫu dùng chung cũng là một sản phẩm cần quản lý: nếu ai cũng sửa được mà không ghi lại, không ai biết thay đổi nào gây ra lỗi và bản nào là chuẩn. Người phụ trách, lịch sử thay đổi kèm lý do và bước thử nghiệm giúp thay đổi có kiểm soát.",
      "Thử trước khi chia sẻ quan trọng vì lỗi trong mẫu dùng chung nhân lên theo số người dùng: một instructions sai ảnh hưởng mọi kết quả của cả nhóm.",
    ],
    contrasts: [
      {
        situation: "Bốn quản lý khách hàng mỗi người giữ một bản sao bảng giá và hướng dẫn văn phong trong Project riêng.",
        wrong: "Hẹn nhau cuối tuần so file và tự cập nhật bản của mình.",
        right: "Giữ một Project với tài liệu hiện hành, chia sẻ cho cả bốn người, và một người phụ trách cập nhật.",
      },
      {
        situation: "Một thành viên muốn đổi cấu trúc mẫu báo cáo mà cả phòng đang dùng.",
        wrong: "Sửa thẳng instructions của Project dùng chung rồi thông báo sau.",
        right: "Đề xuất với người phụ trách, thử trên vài báo cáo thật, ghi lại lý do, rồi mới cập nhật bản chuẩn.",
      },
    ],
    trapNotes: [
      { trap: "\"Để mỗi nhóm giữ phiên bản riêng vì họ hiểu rõ nhất\".", spot: "Đề đang than phiền sự không nhất quán; đáp án giữ nguyên sự phân tán là sai." },
      { trap: "\"Nhờ Claude tự gộp các phiên bản\".", spot: "Thiếu người chịu trách nhiệm và bước duyệt; quản trị mẫu là việc của con người." },
      { trap: "Chia sẻ trước rồi mới thử.", spot: "Trong câu hỏi thứ tự, bước \"chia sẻ\" thường nằm cuối, sau \"thử và chỉnh\"." },
    ],
    confusions: [
      { with: "Nhiều Project giống nhau", diff: "Nhiều bản sao chỉ hợp lý khi bối cảnh thật sự khác nhau (mỗi khách hàng một bộ tài liệu riêng). Cùng một quy trình thì nên dùng chung." },
    ],
    checklist: [
      "Đã có một bản chuẩn duy nhất chưa?",
      "Ai là người phụ trách cập nhật?",
      "Thay đổi có được ghi lại kèm lý do không?",
      "Đã thử với việc thật trước khi cả nhóm dùng chưa?",
    ],
  },
  "projects-skills/skills": {
    why: [
      "Skill giải quyết bài toán \"gõ lại cùng một quy trình\". Thay vì dán các bước vào từng cuộc chat, quy trình được đóng gói một lần, và Claude dùng nó khi công việc đang làm cần đến.",
      "Claude quyết định có dùng Skill hay không dựa trên phần mô tả của Skill. Vì vậy mô tả phải nói rõ Skill làm gì và dùng trong tình huống nào. Một mô tả như \"công cụ hữu ích\" không cho Claude đủ tín hiệu, nên Skill dễ bị bỏ qua.",
      "Skill tách khỏi một Project cụ thể nên dùng được ở nhiều nơi và có thể chia sẻ cho đồng nghiệp. Đó là điểm khác biệt chính với việc ghi quy trình vào instructions của một Project.",
    ],
    contrasts: [
      {
        situation: "Một nhân viên tuyển dụng có quy trình 7 bước để tóm tắt hồ sơ, dùng ở nhiều chat và đồng nghiệp cũng cần.",
        wrong: "Lưu các bước vào file văn bản rồi dán vào mỗi chat; gửi file cho đồng nghiệp tự dán.",
        right: "Đóng gói quy trình thành Skill với mô tả \"dùng khi tóm tắt hồ sơ ứng viên từ ghi chú phỏng vấn\", rồi chia sẻ cho nhóm.",
      },
      {
        situation: "Skill soạn biên bản họp hiếm khi được dùng; mô tả chỉ ghi \"định dạng\".",
        wrong: "Chuyển sang model lớn hơn hoặc viết Skill dài gấp đôi.",
        right: "Viết lại mô tả: Skill dùng để soạn biên bản họp, khi người dùng đưa ghi chú cuộc họp và cần biên bản theo mẫu của công ty.",
      },
    ],
    trapNotes: [
      { trap: "\"Lưu ra file rồi dán vào mỗi chat\".", spot: "Vẫn thủ công; đề nhấn mạnh \"lặp lại\", \"nhiều người\" là tín hiệu chọn Skill." },
      { trap: "\"Tạo Project cho từng ứng viên / từng khách hàng\" để giữ quy trình.", spot: "Quy trình vẫn phải chép vào mỗi Project; đó là overengineering." },
      { trap: "Sửa Skill bằng cách đổi model.", spot: "Vấn đề \"Skill không được dùng\" nằm ở mô tả, không ở model (wrong layer)." },
    ],
    confusions: [
      { with: "Project instructions", diff: "Instructions chỉ có hiệu lực trong một Project; Skill dùng được ở nhiều Project và chat." },
      { with: "Personal preferences", diff: "Preferences là thông tin chung về bạn và cách bạn thích được trả lời; Skill là quy trình nhiều bước cho một loại việc." },
    ],
    checklist: [
      "Quy trình có lặp lại ở nhiều chat hoặc nhiều người không?",
      "Mô tả Skill đã nói rõ làm gì và khi nào dùng chưa?",
      "Khi quy trình đổi, đã cập nhật Skill và thử lại chưa?",
      "Bối cảnh riêng của một mảng việc đã để ở Project thay vì nhét vào Skill chưa?",
    ],
  },
  "projects-skills/memory-and-incognito": {
    why: [
      "Bốn tính năng này trả lời bốn câu hỏi khác nhau. Preferences: bạn muốn Claude luôn trả lời thế nào. Memory: Claude nên nhớ gì về bạn và công việc giữa các cuộc chat. Chat search: Claude có thể tìm lại điều đã bàn ở chat cũ không. Incognito: cuộc chat này có nên được lưu và ghi nhớ không.",
      "Memory hữu ích vì giảm việc lặp lại bối cảnh, nhưng điều gì được nhớ cũng có thể xuất hiện ở cuộc chat khác. Vì vậy Memory có thể xem lại và chỉnh sửa, và việc một lần không muốn được ghi nhớ hợp với incognito hơn.",
      "Incognito thay đổi việc lưu trữ, không thay đổi quy tắc. Thông tin mà chính sách công ty cấm đưa vào công cụ AI thì vẫn bị cấm trong incognito.",
    ],
    contrasts: [
      {
        situation: "Claude cứ nhắc kế hoạch sáp nhập bảo mật của một khách hàng trong các chat không liên quan.",
        wrong: "Bảo Claude hứa không nhắc lại nữa và tiếp tục như cũ.",
        right: "Mở Memory, xoá thông tin về khách hàng đó, và dùng incognito chat cho các việc bảo mật một lần.",
      },
      {
        situation: "Một người lập kế hoạch đã chốt số suất ăn ở một chat tuần trước nhưng không tìm thấy.",
        wrong: "Bắt đầu lại từ đầu và nhập lại mọi con số.",
        right: "Dùng chat search để Claude tìm lại cuộc chat cũ và tiếp tục từ các số đã chốt.",
      },
    ],
    trapNotes: [
      { trap: "Chọn Memory cho câu hỏi riêng tư một lần.", spot: "Đề có \"không muốn được lưu / ghi nhớ\": đáp án là incognito, không phải Memory." },
      { trap: "\"Dùng incognito để đưa dữ liệu bị cấm vào\".", spot: "Bất kỳ đáp án nào dùng tính năng để lách chính sách đều sai." },
      { trap: "\"Thêm yêu cầu vào mọi tin nhắn\" khi Memory nhớ sai.", spot: "Sửa tại nơi lưu (Memory) thay vì chống lại nó ở từng tin nhắn." },
    ],
    confusions: [
      { with: "Chat search và Memory", diff: "Chat search tra lại nội dung cụ thể trong chat cũ; Memory là những điều Claude nhớ về bạn để dùng ở các chat sau." },
      { with: "Incognito và Project riêng", diff: "Project riêng vẫn lưu cuộc chat; incognito không lưu vào lịch sử và không dùng cho Memory (và không mở được trong Project)." },
      { with: "Incognito và tắt Memory cho một chat", diff: "Incognito không lưu chat vào lịch sử; tắt Memory trong menu \"+\" thì chat vẫn được lưu, chỉ không dùng và không thêm vào Memory." },
    ],
    checklist: [
      "Thông tin này áp dụng cho mọi chat (preferences / Memory) hay chỉ một mảng việc (Project)?",
      "Có cần tìm lại chi tiết từ chat cũ không (chat search)?",
      "Có nên để cuộc chat này không vào lịch sử và memory không (incognito)?",
      "Định kỳ xem lại Memory có thông tin cũ hoặc nhạy cảm không.",
    ],
  },
};
