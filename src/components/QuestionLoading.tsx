import { RotateCw } from "kubai-icons-react/line";
import { Button } from "@/components/ui/button.tsx";
import { Card, CardContent } from "@/components/ui/card.tsx";
import { Skeleton } from "@/components/ui/skeleton.tsx";

/** Chỗ giữ chỗ khi đang tải nội dung câu hỏi, hoặc báo lỗi kèm nút thử lại. */
export function QuestionLoading({ failed, onRetry }: { failed?: boolean; onRetry?: () => void }) {
  if (failed) {
    return (
      <Card role="alert">
        <CardContent className="flex flex-col items-start gap-3 text-sm">
          <p className="m-0">Không tải được câu hỏi. Hãy kiểm tra kết nối mạng.</p>
          {onRetry && (
            <Button variant="outline" onClick={onRetry}>
              <RotateCw trigger="parent" data-icon="inline-start" aria-hidden />
              Thử lại
            </Button>
          )}
        </CardContent>
      </Card>
    );
  }
  return (
    <Card aria-busy="true">
      <CardContent className="flex flex-col gap-4">
        <span className="sr-only" aria-live="polite">
          Đang tải câu hỏi…
        </span>
        <div className="flex gap-2">
          <Skeleton className="h-5 w-40" />
          <Skeleton className="h-5 w-24" />
        </div>
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-5 w-4/5" />
        {[0, 1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-16 w-full rounded-2xl" />
        ))}
      </CardContent>
    </Card>
  );
}
