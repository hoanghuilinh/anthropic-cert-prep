import Link from "next/link";
import { PageHeader } from "./PageHeader.tsx";

/** Trang của chứng chỉ chưa có nội dung: thông báo và link sang chứng chỉ đang có. */
export function ComingSoon({ code, text, href }: { code: string; text: string; href: string }) {
  return (
    <div className="flex flex-col gap-4">
      <PageHeader title={`${code}: Sắp có`} />
      <p className="m-0 text-sm text-muted-foreground">
        {text}{" "}
        <Link href={href} className="text-foreground underline underline-offset-4">
          Mở CCAO-F
        </Link>
      </p>
    </div>
  );
}
