# Phân tích đề CCAO-F (Claude Certified Associate – Foundations)

> **Lưu ý (2026-12-06):** 7 domain trong file này là cách phân loại tự đặt của app trước khi có exam guide chính thức. App nay dùng 6 domain chính thức của exam guide v1.1; xem `docs/exam-guide-ccao-f.md`. Các con số dưới đây giữ lại làm lịch sử.

Bản phân tích trên bộ 810 câu của team, ngày 2026-12-04. Cập nhật cùng ngày: bộ câu này (đề luyện thi Udemy của Stephane Maarek và Frank Kane, công ty mua bản quyền, pháp lý cho phép phát hành; xem `data/source/README.md`) đã được phép công bố, nay nằm trong repo tại `data/source/ccao-f-810.json` và đang được đưa vào app với đúng số gốc (xem `docs/NUMBERING.md`).

## Cách phân loại

Mỗi câu gốc có kèm link tới tài liệu chính thức của Anthropic. Câu được xếp vào domain theo nhóm link xuất hiện nhiều nhất trong câu đó; 65 câu không có link thì xếp theo từ khoá trong đề. 33 câu vẫn chưa rõ domain (nhóm "Khác"), phần lớn là câu tổng hợp nhiều chủ đề. Tỷ lệ dưới đây vì vậy là **ước lượng**.

## Domain và tỷ lệ

| # | Domain (id trong app) | Số câu | Tỷ lệ | Nội dung chính |
|---|---|---|---|---|
| 1 | Project, Skill và ghi nhớ (`projects-skills`) | 153 | 18,9% | Instructions và tài liệu của Project, cập nhật khi quy định đổi, Skill cho quy trình lặp lại, Memory, Incognito, quản lý phiên bản mẫu dùng chung |
| 2 | Kiểm chứng và độ tin cậy (`reliability`) | 140 | 17,3% | Dấu hiệu hallucination, đối chiếu trích dẫn với nguồn, dùng code execution cho phép tính, câu hỏi dẫn dắt (Claude chiều theo người hỏi), checklist so với tài liệu gốc, kiểm thử |
| 3 | Tính năng và công cụ (`features`) | 137 | 16,9% | Research, web search, connector (Google Drive...), tạo và sửa file, artifact, upload file, chọn tính năng đúng cho việc |
| 4 | Viết prompt và trình bày kết quả (`prompting`) | 130 | 16,0% | Nêu rõ cấu trúc, ví dụ mẫu, người đọc, giới hạn độ dài, bảng so sánh, chia nhỏ nhiệm vụ vừa phải, sửa lặp từng bước, brainstorm |
| 5 | Sử dụng có trách nhiệm và dữ liệu (`responsible-use`) | 90 | 11,1% | Chính sách AI của tổ chức, phân loại và tối giản dữ liệu nhạy cảm, chuyển lên nhóm quản trị khi chưa rõ, con người quyết định việc có hệ quả, Usage Policy |
| 6 | Chọn model và quản lý context (`models-context`) | 67 | 8,3% | Haiku / Sonnet / Opus, thiết lập effort và extended thinking, cuộc trò chuyện dài (tóm tắt rồi mở chat mới), context window, giới hạn sử dụng |
| 7 | AI Fluency – 4D (`ai-fluency`) | 60 | 7,4% | Delegation, Description, Discernment, Diligence; chia việc giữa người và Claude, mức giám sát tương xứng rủi ro |
| – | Khác | 33 | 4,1% | Câu tổng hợp |

## Dạng câu hỏi

- 81% chọn 1 trong 4 đáp án; 19% chọn 2 đáp án (phần lớn có 5 lựa chọn).
- 90% là tình huống công việc cụ thể (đề dài trung bình ~340 ký tự, đáp án ~110 ký tự), nhân vật là nhân viên văn phòng ở nhiều ngành.
- Khoảng 62 câu (8%) hỏi **thứ tự các bước**, đáp án dạng "2, 4, 1, 5, 3".
- Khoảng 120 câu (15%) hỏi **bước đầu tiên / bước tiếp theo**.
- Chủ đề lặp nhiều nhất trong cả đề và đáp án: con người xem lại / phê duyệt (47% số câu), kiểm tra với nguồn (47%), chính sách và quản trị (20%), effort / extended thinking (19%), Research (10%), Memory (9%).

## Kiểu bẫy hay gặp

1. **Từ tuyệt đối**: always, never, only, guarantee... xuất hiện ở 22% đáp án sai, so với 14% đáp án đúng.
2. **Độ dài không phải gợi ý**: với câu chọn 1, đáp án dài nhất chỉ đúng 20% (thấp hơn mức ngẫu nhiên 25%). Đừng chọn theo độ dài.
3. **Để Claude tự xác nhận**: hỏi lại Claude "có đúng không" thay vì đối chiếu tài liệu gốc.
4. **Bỏ bước con người kiểm tra** ở nội dung có hệ quả (gửi khách hàng, tài chính, tuyển dụng, sức khoẻ).
5. **Kiểm tra quá mức** ở việc rủi ro thấp, dễ sửa (ví dụ gắn nhãn nội bộ): đáp án đúng là giám sát tương xứng, không phải lúc nào cũng thêm người duyệt.
6. **Chọn sai tính năng**: web search khi cần Research nhiều nguồn có trích dẫn; dán lại quy trình mỗi lần thay vì Skill hoặc Project; sửa đầu ra thay vì sửa instructions đã lỗi thời.
7. **Model không hợp việc**: Opus cho việc phân loại hàng loạt đơn giản, Haiku cho phân tích nhiều bước quan trọng.
8. **Sửa nhiều thứ cùng lúc**: viết lại toàn bộ prompt thay vì một thay đổi có mục tiêu rồi so sánh kết quả.
9. **Bỏ qua chính sách** vì nhanh hơn hoặc vì chính sách không nhắc tới trường hợp đó (đáp án đúng: ghi lại rủi ro và hỏi nhóm quản trị).
10. **Viết lại prompt để sửa phép tính**: nên dùng code execution trên file thay vì nhờ Claude tính nhẩm.

## Tài liệu chính thức được dẫn nhiều nhất

- Projects: [How can I create and manage projects?](https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects), [What are projects?](https://support.claude.com/en/articles/9517075-what-are-projects)
- Độ tin cậy: [Claude is providing incorrect or misleading responses](https://support.claude.com/en/articles/8525154-claude-is-providing-incorrect-or-misleading-responses-what-s-going-on)
- Prompt: [My prompt isn't giving me a helpful answer](https://support.claude.com/en/articles/7996857-my-prompt-isn-t-giving-me-a-helpful-answer), [Prompt engineering overview](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering)
- Kiểm thử: [Develop tests](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests), [Strengthen guardrails](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails)
- Chính sách: [Usage Policy](https://www.anthropic.com/legal/aup)
- AI Fluency: [The 4 Ds of AI Fluency](https://academy.claude.com/tutorials/the-4-ds-of-ai-fluency-behavioral-indicators), [AI Fluency: Framework & Foundations](https://academy.claude.com/courses/ai-fluency-framework-foundations)
- Tính năng: [Research](https://support.claude.com/en/articles/11088861-use-research-on-claude), [Web search](https://support.claude.com/en/articles/10684626-enable-and-use-web-search), [Connectors](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities), [Skills](https://support.claude.com/en/articles/12512176-what-are-skills), [Create and edit files](https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude)
- Ghi nhớ: [Chat search and memory](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context), [Incognito chats](https://support.claude.com/en/articles/12260368-use-incognito-chats)
- Model: [Choosing the right Claude model](https://academy.claude.com/tutorials/choosing-the-right-claude-model), [Model, effort and thinking settings](https://support.claude.com/en/articles/8664678-change-the-model-effort-and-thinking-settings)
- Dữ liệu: [Sensitive data in chats](https://support.claude.com/en/articles/8325621-i-would-like-to-input-sensitive-data-into-my-chats-with-claude-who-can-view-my-conversations)

## Phân bổ câu viết mới

Kế hoạch lên 300 câu (ccao-f-ai-101…300, 8 lô × 25 câu). Đích theo domain: projects-skills 59, reliability 54, features 53, prompting 50, responsible-use 35, models-context 26, ai-fluency 23. Mỗi lô giữ khoảng 20% câu chọn 2 đáp án, 8% câu sắp xếp thứ tự, 15% câu "bước đầu / bước tiếp theo", đáp án đúng của câu chọn 1 chia đều A/B/C/D, và **đáp án đúng chỉ dài nhất ở khoảng 20% số câu** (như đề thật) để người học không đoán theo độ dài. Đáp án sai phải hợp lý (đúng kiểu bẫy trong `TRAP_TAGS`), không dùng phương án lạc đề hiển nhiên.

Lô 4 (25 câu, ccao-f-ai-101…125): thêm Skill có script, quyền chia sẻ Project, phạm vi memory theo Project, tạo tệp PowerPoint, Research kèm connector, prompt cho tài liệu dài, nói lý do đằng sau chỉ dẫn, Usage Policy (đánh giá giả), tuyển dụng công bằng, lưu đệm tài liệu Project để tiết kiệm hạn mức, ba phần của Description và Diligence. Đáp án đúng dài nhất: 3/18 câu chọn 1.

Lô 5 (25 câu, ccao-f-ai-126…150): cấp Skill cho cả tổ chức, nhập memory từ trợ lý khác, cơ chế nạp Skill, bàn giao Project dùng chung, quy tắc nhóm đặt ở Project (không phải Memory), Claude khẳng định sai là đã gửi email, số liệu bất thường trong biểu đồ, dấu hiệu báo cáo Research cần kiểm thêm, tiêu chí + ví dụ để phân loại nhất quán, rà soát theo mẫu cho khối lượng lớn, đọc ảnh bảng trắng, chia sẻ artifact có dữ liệu nội bộ, Cowork với quyền thư mục tối thiểu, chuỗi prompt cho hồ sơ thầu, role prompting, cách dùng ví dụ, định dạng thư cá nhân, dữ liệu gói thương mại không dùng để huấn luyện theo mặc định, tin tuyển dụng thiên lệch tuổi, gộp yêu cầu để tiết kiệm hạn mức, ba phần của Delegation và Discernment. Đáp án đúng dài nhất: 3/18 câu chọn 1.

Lô 6 (25 câu, ccao-f-ai-151…175): gom instructions mâu thuẫn, chọn Project thay vì Skill cho tài liệu một khách hàng, bảo trì knowledge (gỡ bản cũ, đặt tên rõ), giới hạn hiển thị Project nhạy cảm, Skill bỏ qua tệp mẫu (sửa chỉ dẫn, không phải mô tả), cụm từ định lượng mơ hồ, tài liệu tham khảo bịa, prompt trung lập, kiểm thử với đầu vào tiếng Việt, thứ tự triển khai connector, thu hẹp phạm vi Research, sửa tệp có sẵn, việc cần connector, định hướng nguồn chính thức khi web search, thử prompt với người không có bối cảnh, đánh giá ý tưởng theo tiêu chí, nhờ Claude soạn prompt, chia nhỏ nhiệm vụ vừa phải, audit log, cắt ảnh chụp màn hình, phòng prompt injection khi có công cụ, sửa prompt trước khi đổi model, thứ tự chuyển chat dài, Process description, ba chế độ Automation/Augmentation/Agency. Đáp án đúng dài nhất: 3/18 câu chọn 1.

Lô 7 (25 câu, ccao-f-ai-176…200): phạm vi memory và tìm kiếm theo Project, mẫu bố cục trong knowledge, chọn việc phù hợp làm Skill, gỡ dữ liệu nhạy cảm trước khi chia sẻ Project, ghi quyết định vào knowledge, người thông thạo kiểm bản dịch an toàn, đối chiếu tóm tắt cuộc gọi với bản ghi, dấu hiệu Claude chiều người dùng, thứ tự chấm có người (thang chấm, chấm mẫu độc lập, thống nhất), code execution loại trùng dữ liệu, Cowork cho việc tệp nhiều bước, web search làm được gì, sửa có mục tiêu một artifact, tách output bằng thẻ, nhiều phương án slogan khác giọng, chi tiết cốt lõi cho thông báo khách hàng, viết lại prompt khi chat rối, mạo danh cơ quan bầu cử (Usage Policy), tài liệu đối tác theo NDA, nội dung hướng dẫn dùng AI, extended thinking để xem lập luận, những gì nằm trong context window, phân bổ model theo hạn mức, Transparency diligence, Product discernment. Đáp án đúng dài nhất: 4/19 câu chọn 1.

Lô 8 (25 câu, ccao-f-ai-201…225): mô tả Skill quá rộng khiến Skill nạp nhầm, gỡ mật khẩu khỏi Skill dùng chung, phân biệt instructions và knowledge, Skill không thay connector, tách Project theo khách hàng cạnh tranh, tính tổng bằng code execution, tiêu chí kiểm thử đo được, thứ tự xử lý lỗi trong bản tin đã gửi, hỏi quy định nội bộ khi không có tài liệu, giới hạn dữ liệu huấn luyện (phiên bản phần mềm, tỷ giá), tạo tệp Word, bổ sung cho yêu cầu Research, Cowork trước bước xoá vĩnh viễn, vẽ biểu đồ từ CSV, đánh giá theo tiêu chí trước khi kết luận, yêu cầu mâu thuẫn trong prompt, giữ nguyên phần bắt buộc khi chỉnh sửa, định dạng bảng để dán vào bảng tính, quyền tác giả khi đăng lại bài trả phí, thứ tự xử lý khi lỡ đưa dữ liệu vào công cụ chưa duyệt, trách nhiệm quản lý khi AI soạn đánh giá hiệu suất, khi nào bật extended thinking, Platform awareness, Performance discernment. Đáp án đúng dài nhất: 4/18 câu chọn 1.

Lô 9 (25 câu, ccao-f-ai-226…250): instructions nhắc tên tệp đã thay, knowledge chỉ có trong chat mở trong Project, thứ tự cập nhật Skill dùng chung, ví dụ trong knowledge để giữ phong cách, personal preferences và Project, tóm tắt nói nhân quả khi nguồn chỉ thấy liên quan, xem cách tính khi số liệu nghi sai, tách nội dung từ tài liệu với kiến thức chung, hiệu chỉnh Claude khi làm người chấm, xem lại trước khi connector gửi lời mời lịch, Claude không tạo ảnh chân thực, tải nguyên PDF có biểu đồ, việc nên dùng code execution, lịch sử phiên bản artifact, mẫu prompt có chỗ trống, hỏi lý do có thể thất bại thay vì hỏi có tốt không, góp ý cụ thể kèm lý do, chuyển thể thay vì dịch sát chữ, AI trả lời khách về bảo hiểm, báo trước khi ghi âm cuộc họp, dữ liệu cần duyệt trước, câu trả lời bị dừng giữa chừng, chọn model bằng bộ thử, Performance description, Deployment diligence. Đáp án đúng dài nhất: 4/19 câu chọn 1.

Lô 10 (25 câu, ccao-f-ai-251…275): mỗi kỳ báo cáo một chat mới trong Project, gộp hai Skill mâu thuẫn, instructions của Project hoạt động thế nào, thứ tự thay Project cũ, trả lời tiếng Việt từ tài liệu tiếng Anh, chạy lại cả bộ thử sau khi sửa prompt, tránh tin tưởng quá mức khi lâu nay đúng, kiểm công thức bảng tính, ngày tháng mơ hồ (03/04), Project + web search cho bản tin hằng tuần, nhận định đúng về artifact, ảnh chụp màn hình thông báo lỗi, rút gọn báo cáo Research, ví dụ để truyền giọng văn, tóm tắt cuộc họp theo việc cần làm, đưa bảng thông số chính thức vào prompt, nói rõ mình ở phía nào khi rà hợp đồng, tách yêu cầu dài thành danh sách, chấm điểm nhân viên từ tin nhắn, mạo danh đồng nghiệp, khi Claude từ chối yêu cầu hợp lệ, model nào cũng đọc được ảnh, hỏi cụ thể khi knowledge lớn, Problem awareness, Task delegation. Đáp án đúng dài nhất: 4/19 câu chọn 1.

Lô 11 (25 câu, ccao-f-ai-276…300, lô cuối): chia sẻ Project cho người mới thay vì gửi tệp, gọi Skill theo tên, gỡ dữ liệu sức khoẻ và mật khẩu trước khi chia sẻ rộng, chuẩn bị trước khi xoá Project, chỉ dẫn N/A quá chặt, thứ tự gỡ lỗi output kém, hai chat trả lời mâu thuẫn khi không có tài liệu, hiểu đúng hallucination, tóm tắt phản hồi bị lệch, PDF có mật khẩu, việc phù hợp với Research, link tệp không hoạt động khi chưa bật tạo tệp, thứ tự thiết lập Cowork, kiểm dữ liệu trước khi chia sẻ chat, nói những gì đã thử khi nhờ xử lý sự cố, đọc trong vai khách hàng hoài nghi, prompt bài đăng mạng xã hội, thứ tự ưu tiên khi nguồn mâu thuẫn, dùng AI trong bài thi cấm AI, connector bên thứ ba truy cập email, ghi chú tư vấn học sinh, kiểm thử khi đổi model, yếu tố chọn model, chế độ Agency, Process discernment. Đáp án đúng dài nhất: 4/18 câu chọn 1.

**Tổng kết bộ 300 câu (2026-12-05):** đúng đích domain (59/54/53/50/35/26/23); 221 câu chọn 1 (đáp án đúng A 54, B 56, C 56, D 55; đáp án đúng dài nhất ở 34/221 ≈ 15%), 61 câu chọn 2, 18 câu sắp xếp thứ tự. Câu viết thêm sau tiếp tục từ `ccao-f-ai-301`.

Rà lại 100 câu cũ (ccao-f-ai-001…100): viết lại phương án sai cho hợp lý và dài tương đương (trước đó 69/74 câu chọn 1 có đáp án đúng dài nhất, nhiều phương án sai lạc đề hiển nhiên). Giữ nguyên đề, đáp án đúng và ý nghĩa. Sau khi sửa, cả 125 câu: đáp án đúng dài nhất ở 8/92 câu chọn 1 (không tính câu thứ tự).

Lô 3 (45 câu, ccao-f-056…100) nâng ngân hàng lên 100 câu, khớp tỷ lệ domain của bộ tham khảo (20/18/18/17/11/9/7), 20 câu chọn 2 đáp án, 6 câu sắp xếp thứ tự, đáp án đúng của câu chọn 1 chia đều 20/20/20/20, và mọi thuật ngữ trong bảng thuật ngữ đều có ít nhất một câu liên kết.

Lô 2 (20 câu, ccao-f-036…055) thêm 3 câu sắp xếp thứ tự (dạng `steps`) và 4 câu chọn 2 đáp án; tổng hiện có 55 câu, đáp án đúng của câu chọn 1 được cân đều A/B/C/D.

Lô đầu (35 câu, gồm 5 câu mẫu cũ) viết theo tỷ lệ trên, làm tròn: 4 domain lớn mỗi domain 6 câu, sử dụng có trách nhiệm 5 câu, model và AI Fluency mỗi domain 3 câu; khoảng 1/5 là câu chọn 2 đáp án.

**Câu viết thêm theo v1.1 (ccao-f-ai-301…417, 2026-12-06):** 117 câu cho các kỹ năng còn ít câu sau khi gắn kỹ năng: End-to-End Deliverable Workflows 18, Capability Communication 16, Delegation and Workflow Redesign 14, Repeatable Workflow Design 6, Configuration Lifecycle 12, Connector and Knowledge 7, Project Configuration 5, Use-Case Appropriateness 12, Policy and Diligence 7, Data Protection 4, Review Depth 7, Fitness for Purpose 5, Output Adaptation 4. Mỗi lô giữ đáp án đúng chia đều và chỉ dài nhất ở khoảng 4/20 câu (cả bản tiếng Việt, `npm run audit:vi` sạch). Cùng đợt, 8 câu AI kiểu hỏi định nghĩa (044, 062, 068, 072, 097, 178, 187, 253) được viết lại phần đề thành tình huống, giữ nguyên đáp án.

**Lô bổ sung (ccao-f-ai-418…457, 2026-12-06):** 40 câu cho 5 kỹ năng còn dưới 40 câu: Capability Communication 12, End-to-End Deliverable Workflows 10, Configuration Lifecycle 8, Review Depth 6, Output Adaptation 4. Tình huống mới, không trùng các câu trước (ví dụ mô tả năng lực cho giám đốc, kiểm số giữa các giai đoạn, Skill chia sẻ tự cập nhật bản mới, chuyển cấp khi vượt thẩm quyền). Đáp án đúng chỉ dài nhất ở 7/35 câu chọn một; `npm run audit:vi` sạch.

**Lô bổ sung 2 (ccao-f-ai-458…482, 2026-12-06):** 25 câu để mọi kỹ năng có ít nhất 40 câu: Capability Communication 8, End-to-End Deliverable Workflows 8, Configuration Lifecycle 5, Review Depth 4. Đáp án đúng chia đều 6/6/6/6 ở câu chọn một, chỉ dài nhất ở 3 câu; `npm run audit:vi` sạch.

**Lô cân domain (ccao-f-ai-483…512, 2026-12-06):** 30 câu cho hai domain còn thấp hơn tỷ lệ chính thức: Responsible Use and Governance 22 (Use-Case Appropriateness 8, Data Protection 7, Policy and Diligence 7), Workflow Design 8 (Repeatable Workflows 4, Delegation 4). Sau lô này (1440 câu): Responsible Use 15,0% (đích 17%), Workflow Design 16,7% (đích 18%), Output Quality 20,5% (đích 20%), các domain còn lại 15,7–16,1% (đích 15%). Thi thử vẫn rút câu theo đúng tỷ lệ chính thức nên chênh lệch ngân hàng chỉ ảnh hưởng độ đa dạng câu. Cùng đợt: 17 câu cũ khuyên "bật extended thinking" được viết lại theo cách chỉnh effort hiện nay (thinking luôn bật ở các model mới), và sửa 3 chỗ mô tả incognito "không lưu gì".

**Lô cân domain 2 (ccao-f-ai-513…586, 2026-12-07):** 74 câu để cả ngân hàng đạt đúng tỷ lệ chính thức: Responsible Use and Governance 41 (Use-Case Appropriateness 14, Data Protection 14, Policy and Diligence 13), Workflow Design 33 (Repeatable Workflows 12, Delegation 12, End-to-End Workflows 5, Capability Communication 4). Sau lô này (1514 câu): Output Quality 19,5% (đích 20%), Workflow Design 18,0% (đích 18%), Responsible Use 17,0% (đích 17%), Task and Prompting 15,3%, Capability Selection 15,3%, Configuration and Knowledge 14,9% (đích 15%). Mỗi lô đáp án đúng chia đều A/B/C/D, đáp án đúng dài nhất ở khoảng 1/5 số câu, `audit:vi` sạch.

**Lô kỹ năng ít câu (ccao-f-ai-587…626, 2026-12-07):** 40 câu, mỗi kỹ năng đang ở mức 40 câu thêm 10: Task Decomposition, Review Depth and Escalation, Connector and Knowledge Management, Configuration Lifecycle and Degradation (đều lên 50). Sau lô này (1554 câu): Output Quality 19,6% (đích 20%), Workflow Design 17,6% (18%), Responsible Use 16,5% (17%), Configuration and Knowledge 15,8%, Task and Prompting 15,6%, Capability Selection 14,9% (15%). Kỹ năng ít câu nhất còn Output Adaptation 43, Capability Communication 44, End-to-End 45.

**Lô hoàn thiện (ccao-f-ai-627…654, 2026-12-07):** 28 câu: Output Adaptation 7, Capability Communication 6, End-to-End Workflows 5 (cả ba lên 50), Responsible Use 6 (mỗi kỹ năng 2), Capability Selection 4 (chọn tính năng 2, context và memory 1, model và effort 1). Sau lô này (1582 câu), mọi kỹ năng có ít nhất 50 câu: Output Quality 19,7% (đích 20%), Workflow Design 18,0% (18%), Responsible Use 16,6% (17%), Configuration and Knowledge 15,5%, Task and Prompting 15,3%, Capability Selection 14,9% (15%).

**Rà phân loại câu team (2026-12-07):** đổi domain hoặc kỹ năng của 13 câu team, không đổi đề và đáp án, mỗi câu ghi một dòng trong `original.notes`. Sang Output Adaptation: 001, 300, 363. Sang Hallucination and Verification: 469, 562, 730. Sang Review Depth: 365, 409, 705, 807. Sang Fitness for Purpose: 387. Sang Data Protection: 568. Đổi kỹ năng trong Responsible Use (Data Protection sang Use-Case): 404. Sau khi đổi (1582 câu): Output Quality 20,3%, Workflow Design 17,8%, Responsible Use 16,6%, Configuration and Knowledge 15,5%, Task and Prompting 15,1%, Capability Selection 14,7%.

**Rà hình thức đáp án (2026-12-14, PR #50):** đo bộ Claude biên soạn so với bộ chính (đề của team, gần đề thật nhất) để người học không đoán được đáp án nhờ hình thức. Trước khi sửa: 101/537 câu chọn 1 có đáp án đúng dài hơn 1,3 lần trung bình đáp án sai (bộ chính 7/602), đáp án đúng ngắn nhất chỉ 7,6% (bộ chính 17,9%); câu chọn 2 dồn vào cặp A+C (40/99), không câu nào D+E, và 38 câu viết thêm chỉ có 4 lựa chọn. Đã sửa: cân độ dài 101 câu (rút gọn đáp án đúng hoặc viết đầy đủ hơn phương án sai, viết lại `why`), thêm phương án sai thứ 5 cho 38 câu chọn 2, xếp lại thứ tự đáp án 99 câu chọn 2 để mỗi cặp vị trí có 9–10 câu, rồi rút nhẹ phương án sai dài nhất ở 55 câu để đáp án đúng dài nhất không tụt quá thấp (tránh mẹo ngược "loại đáp án dài nhất"). Sau khi sửa: đáp án đúng dài nhất 94/537 (17,5%), ngắn nhất 66/537 (12,3%), không câu nào trên 1,3 lần; đáp án đúng A/B/C/D 132/138/138/129. Không đổi đề, đáp án đúng hay ý đúng / sai của phương án nào. Khi viết câu mới, đo lại bằng các chỉ số này (đúng dài nhất 15–20%, không câu nào đáp án đúng trên 1,1 lần trung bình đáp án sai, câu chọn 2 có 5 lựa chọn và cặp đáp án đúng chia đều).
