import { S } from "./sources.ts";
import type { Lesson } from "./types.ts";

export const PROJECTS_SKILLS: Lesson[] = [
  {
    slug: "projects-skills/what-are-projects",
    domain: "config-knowledge",
    skills: ["project-configuration"],
    title: "Project là gì và khi nào nên dùng",
    summary: "Phân biệt Project với một cuộc chat thường, và biết Project giúp gì (và không giúp gì) cho công việc lặp lại.",
    keyPoints: [
      "Project là không gian làm việc cho một mảng việc: gom instructions, Project knowledge (file tham chiếu) và danh sách cuộc chat riêng.",
      "Instructions và knowledge áp dụng cho mọi cuộc chat mở trong Project, nên kết quả nhất quán giữa các lần làm.",
      "Trên gói trả phí, khi tài liệu gần chạm giới hạn context window, Project tự chuyển sang retrieval (RAG): chỉ lấy đoạn liên quan nhất cho từng câu hỏi, nhờ đó chứa được nhiều tài liệu hơn.",
      "Project không tự động làm việc thay bạn (không tự gửi email, không tự chạy theo lịch) và không bảo đảm kết quả luôn đúng.",
    ],
    whenToUse: [
      "Việc lặp lại có cùng tài liệu tham chiếu: báo cáo tháng, mô tả sản phẩm, trả lời theo một bộ quy định.",
      "Một khách hàng hay một dự án có bối cảnh riêng cần giữ tách khỏi các việc khác.",
      "Nhóm cần dùng chung một bộ hướng dẫn và tài liệu.",
    ],
    whenNot: [
      "Việc làm một lần, ngắn (dịch một câu, sửa một đoạn): chat thường là đủ.",
      "Thói quen cá nhân áp dụng ở mọi nơi: đặt ở personal preferences.",
      "Một quy trình nhiều bước dùng ở nhiều Project khác nhau: hợp với Skill hơn.",
    ],
    example: {
      situation: "Một chuyên viên làm báo cáo quý, lần nào cũng phải dán lại hướng dẫn trình bày và bảng định nghĩa chỉ số.",
      approach: "Tạo một Project, đưa hướng dẫn vào instructions và bảng định nghĩa vào Project knowledge. Mỗi quý mở chat mới trong Project, chỉ cần đưa số liệu của quý đó.",
    },
    traps: [
      "Đáp án nói Project \"guarantees\" kết quả đúng hoặc \"automatically sends\" báo cáo: loại ngay.",
      "Dựng Project cho một việc làm một lần: quá phức tạp (overengineering).",
      "Nghĩ Project \"học thuộc\" tài liệu vĩnh viễn: tài liệu chỉ được dùng làm bối cảnh khi trả lời.",
    ],
    recap: [
      "Project = instructions + knowledge + chat riêng cho một mảng việc lặp lại.",
      "Tài liệu nhiều thì RAG lấy đoạn liên quan; giữ file gọn, cập nhật, đặt tên rõ.",
      "Việc một lần: chat thường. Thói quen chung: preferences. Quy trình dùng nhiều nơi: Skill.",
    ],
    terms: ["project", "project-knowledge", "project-instructions", "rag", "skill", "preferences"],
    sources: [S.whatProjects, S.projects, S.rag],
  },
  {
    slug: "projects-skills/project-instructions",
    domain: "config-knowledge",
    skills: ["persistent-instructions"],
    title: "Viết và cập nhật Project instructions, Project knowledge",
    summary: "Khi kết quả trong Project sai theo một kiểu lặp lại, sửa ở nguồn (instructions, knowledge) thay vì sửa từng đầu ra.",
    keyPoints: [
      "Project instructions nên nói rõ vai trò, người đọc, định dạng, quy tắc bắt buộc và điều cần tránh.",
      "Project knowledge chỉ nên chứa tài liệu hiện hành, đã duyệt và thật sự cần. Bản cũ để lẫn vào sẽ khiến Claude lúc dùng thông tin cũ, lúc dùng thông tin mới.",
      "Dấu hiệu cần sửa: kết quả theo quy định đã đổi, dùng tên gọi cũ, hoặc lần nào cũng phải sửa tay cùng một chỗ.",
      "Sau khi sửa, chạy thử một việc thật để xác nhận.",
    ],
    whenToUse: [
      "Quy định, thang điểm, mẫu biểu, tên phòng ban thay đổi.",
      "Cùng một lỗi xuất hiện ở mọi lần làm trong Project.",
      "Thêm hoặc gỡ tài liệu tham chiếu.",
    ],
    whenNot: [
      "Một lỗi chỉ xảy ra một lần: góp ý trong cuộc chat đó là đủ.",
      "Sở thích riêng của một thành viên (phông chữ, cách xưng hô cá nhân): không đưa vào instructions dùng chung.",
    ],
    example: {
      situation: "Công ty đổi thang đánh giá nhà cung cấp từ 3 lên 5 tiêu chí, nhưng các bản đánh giá trong Project vẫn dùng 3 tiêu chí cũ.",
      approach: "Sửa instructions để nêu thang 5 tiêu chí, thay file thang điểm cũ bằng file mới trong knowledge, rồi chạy thử một bản đánh giá.",
    },
    traps: [
      "\"Sửa tay từng bản sau khi Claude làm xong\": chỉ chữa triệu chứng (partial fix).",
      "\"Nhắc Claude ở đầu mỗi cuộc chat\": dễ quên, instructions cũ vẫn mâu thuẫn.",
      "\"Thêm một file nữa để phân định\" khi đã có hai bản mâu thuẫn: càng rối; đúng là gỡ bản cũ và ghi rõ bản chuẩn.",
    ],
    recap: [
      "Lỗi lặp lại trong Project thì sửa instructions hoặc knowledge, rồi chạy thử.",
      "Knowledge: chỉ tài liệu hiện hành, đã duyệt; gỡ bản cũ.",
      "Đừng đưa dữ liệu nhạy cảm hay tài liệu \"phòng khi cần\" vào knowledge.",
    ],
    terms: ["project-instructions", "project-knowledge", "project"],
    sources: [S.projects],
  },
  {
    slug: "projects-skills/shared-templates",
    domain: "workflow-design",
    skills: ["repeatable-workflows"],
    title: "Project dùng chung cho nhóm",
    summary: "Cách lập và quản lý một Project mà nhiều người cùng dùng để kết quả nhất quán.",
    keyPoints: [
      "Một nguồn duy nhất: một Project dùng chung tốt hơn mỗi người một bản sao, vì bản sao sẽ dần lệch nhau.",
      "Trình tự lập: xác định mục đích và người dùng, thêm tài liệu và instructions, thử với việc thật, rồi mới chia sẻ.",
      "Mẫu dùng chung cần người phụ trách, ghi lại thay đổi kèm lý do, thử trước khi áp dụng và công bố một bản chuẩn.",
      "Bàn giao cho đồng nghiệp sẽ phụ trách từ nay: ghi lại mục đích, cách chạy, nguồn dữ liệu, bước kiểm tra, ai duyệt và khi nào cần cập nhật, để quy trình vẫn chạy đúng khi bạn không còn tham gia.",
      "Trên gói Team hoặc Enterprise, Project có thể chia sẻ với đồng nghiệp với quyền Can view (dùng) hoặc Can edit (sửa instructions, knowledge). Chat của mỗi người trong Project vẫn riêng tư nếu họ không tự chia sẻ.",
    ],
    whenToUse: [
      "Nhiều người làm cùng một loại sản phẩm (bản tin, đề xuất, báo cáo) cho khách hàng.",
      "Kết quả giữa các thành viên khác nhau dù cùng nhiệm vụ.",
    ],
    whenNot: [
      "Việc riêng của một người, không ai khác dùng.",
      "Khi chưa thử: đừng chia sẻ một Project còn dở dang cho cả nhóm.",
    ],
    example: {
      situation: "Năm nhóm khu vực tự sửa instructions của mẫu Project bản tin, giờ không ai biết bản nào là chuẩn.",
      approach: "Chỉ định người phụ trách, gom lại một bản chuẩn đã duyệt, ghi nhật ký thay đổi, thử thay đổi trước khi áp dụng, và để mọi nhóm dùng chung bản đó.",
    },
    traps: [
      "\"Để mỗi nhóm giữ bản riêng\": giữ nguyên sự không nhất quán.",
      "\"Nhờ Claude tự gộp các phiên bản\": không có ai chịu trách nhiệm và không có bước duyệt.",
      "Chia sẻ trước khi thử: cả nhóm cùng dùng một bản lỗi.",
    ],
    recap: [
      "Một Project dùng chung thay cho nhiều bản sao.",
      "Mục đích, rồi tài liệu và instructions, thử, rồi mới chia sẻ.",
      "Mẫu dùng chung cần người phụ trách, lịch sử thay đổi, bản chuẩn.",
    ],
    terms: ["project", "project-instructions"],
    sources: [S.sharing, S.projects],
  },
  {
    slug: "projects-skills/skills",
    domain: "config-knowledge",
    skills: ["project-configuration"],
    title: "Skill: đóng gói quy trình lặp lại",
    summary: "Khi nào chọn Skill thay vì Project hay gõ lại hướng dẫn, và vì sao mô tả của Skill quan trọng.",
    keyPoints: [
      "Skill là thư mục chứa hướng dẫn (có thể kèm script và tài nguyên) cho một quy trình lặp lại. Claude chỉ nạp Skill khi việc đang làm cần đến, nên không làm đầy context. Skill cần bật code execution.",
      "Skill dùng được ở nhiều cuộc chat, kể cả ngoài một Project cụ thể, và có thể chia sẻ cho nhóm; trên gói Team, Enterprise, Owner có thể cấp Skill cho cả tổ chức.",
      "Claude dựa vào phần mô tả của Skill để biết khi nào dùng. Mô tả mơ hồ thì Skill ít được dùng.",
      "Khi quy trình thay đổi, cập nhật Skill rồi chạy thử.",
      "Chọn đúng chỗ cho từng yêu cầu: quy tắc luôn áp dụng trong một mảng việc đặt ở Project instructions; tài liệu tham khảo đặt ở knowledge; quy trình nhiều bước dùng lại ở nhiều nơi đóng gói thành Skill. Skill được chia sẻ tự cập nhật khi người tạo sửa; chỉ cài Skill từ nguồn tin cậy.",
    ],
    whenToUse: [
      "Bạn hay nhóm gõ lại cùng một quy trình nhiều bước ở nhiều cuộc chat.",
      "Một bộ quy tắc định dạng hay văn phong cần áp dụng nhất quán cho nhiều người.",
    ],
    whenNot: [
      "Bối cảnh riêng của một mảng việc (tài liệu khách hàng, brief dự án): dùng Project.",
      "Thông tin về bản thân bạn (vai trò, văn phong chung): dùng personal preferences hoặc Memory.",
      "Việc làm một lần.",
    ],
    example: {
      situation: "Một nhóm bản địa hoá áp dụng cùng năm quy tắc dịch, nhưng thành viên mới hay quên vài quy tắc.",
      approach: "Đóng gói năm quy tắc thành một Skill với mô tả rõ \"dùng khi dịch chữ trong ứng dụng\", rồi chia sẻ cho cả nhóm.",
    },
    traps: [
      "\"Lưu ra file rồi dán vào mỗi chat\": vẫn thủ công, dễ dán thiếu.",
      "\"Tạo Project riêng cho từng ca\": quá phức tạp, quy trình vẫn lặp lại ở từng Project.",
      "Skill không được dùng mà đáp án bảo đổi model: vấn đề nằm ở mô tả của Skill.",
    ],
    recap: [
      "Quy trình lặp lại, nhiều nơi, nhiều người: Skill.",
      "Mô tả Skill phải nói rõ làm gì và khi nào dùng.",
      "Bối cảnh một mảng việc: Project. Thông tin về bạn: preferences / Memory.",
    ],
    terms: ["skill", "project", "preferences", "memory", "third-party-skill", "persistent-instructions"],
    sources: [S.skills, S.useSkills],
  },
  {
    slug: "projects-skills/memory-and-incognito",
    domain: "capability-selection",
    skills: ["context-memory", "data-protection"],
    title: "Memory, chat search, preferences và incognito",
    summary: "Chọn đúng cách để Claude nhớ (hoặc không nhớ) thông tin giữa các cuộc chat.",
    keyPoints: [
      "Personal preferences (trong Settings mới tên là \"Instructions for Claude\"): thiết lập chung bạn tự viết (vai trò, văn phong, định dạng), áp dụng cho mọi cuộc chat.",
      "Memory: Claude nhớ thông tin về bạn và công việc giữa các cuộc chat; bạn có thể xem lại, sửa hoặc xoá điều đã nhớ. Mỗi Project có memory riêng, không lẫn sang Project khác.",
      "Chat search (gói trả phí): Claude tìm lại nội dung trong các cuộc chat trước để tiếp tục công việc; trong một Project thì chỉ tìm trong Project đó.",
      "Incognito chat: không lưu vào lịch sử, không dùng và không thêm vào Memory, chỉ mở được ngoài Project. Chat vẫn được lưu giữ 30 ngày vì lý do an toàn (lâu hơn nếu tổ chức đặt thời hạn lưu riêng), và không làm một việc bị chính sách cấm trở nên được phép. Muốn bỏ qua Memory mà vẫn giữ chat: tắt Memory trong menu \"+\" trước tin nhắn đầu.",
    ],
    whenToUse: [
      "Lặp lại thông tin về bản thân ở mọi chat: preferences hoặc Memory.",
      "Muốn tiếp tục từ điều đã chốt ở chat cũ: chat search.",
      "Câu hỏi riêng tư, một lần, không muốn được ghi nhớ: incognito.",
    ],
    whenNot: [
      "Đừng dùng incognito để lách chính sách dữ liệu của tổ chức.",
      "Đừng bật Memory rồi để thông tin bảo mật của khách hàng xuất hiện ở các chat không liên quan: xem lại và xoá.",
    ],
    example: {
      situation: "Memory vẫn giữ sở thích viết trang trọng, trong khi người dùng giờ muốn giọng thân mật cho ghi chú nội bộ.",
      approach: "Mở phần Memory, sửa hoặc xoá sở thích cũ, thay vì phải thêm \"viết thân mật\" vào mọi tin nhắn.",
    },
    traps: [
      "Nhầm incognito với Memory: incognito là KHÔNG nhớ.",
      "\"Dùng incognito nên được đưa dữ liệu bị cấm vào\": sai.",
      "\"Bảo Claude hứa sẽ quên\": lời hứa trong chat không xoá được điều đã nhớ.",
    ],
    recap: [
      "Thông tin về bạn: preferences / Memory (xem và sửa được).",
      "Tìm lại chat cũ: chat search.",
      "Không muốn lưu: incognito, nhưng không lách được chính sách.",
    ],
    terms: ["memory", "chat-search", "incognito", "preferences"],
    sources: [S.memory, S.incognito, S.personal],
  },
];
