/** Chỗ giữ chỗ khi đang tải nội dung câu hỏi, hoặc báo lỗi kèm nút thử lại. */
export function QuestionLoading({ failed, onRetry }: { failed?: boolean; onRetry?: () => void }) {
  if (failed) {
    return (
      <div className="notice" role="alert">
        <p>Không tải được câu hỏi. Hãy kiểm tra kết nối mạng.</p>
        {onRetry && (
          <button type="button" className="btn" onClick={onRetry}>
            Thử lại
          </button>
        )}
      </div>
    );
  }
  return (
    <p className="empty" aria-live="polite">
      Đang tải câu hỏi…
    </p>
  );
}
