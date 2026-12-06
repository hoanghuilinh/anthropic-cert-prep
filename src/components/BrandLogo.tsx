import Image from "next/image";
import { cn } from "@/lib/utils.ts";

/** Logo CertPrep (SVG, cũng là favicon `src/app/icon.svg`). Trang trí, đi kèm chữ "CertPrep" nên `alt` rỗng. */
export function BrandLogo({ className }: { className?: string }) {
  return (
    <Image src="/brand/logo.svg" unoptimized alt="" width={64} height={64} className={cn("size-8 shrink-0", className)} />
  );
}

/**
 * Huy hiệu của một chứng chỉ (`public/certs/<mã thường>.svg`, vector nên luôn nét, mỗi chứng chỉ một màu).
 * Chứng chỉ "Sắp có" hiện mờ (vẫn giữ màu riêng). Luôn đi kèm mã chứng chỉ bằng chữ nên `alt` rỗng.
 */
export function CertLogo({ code, muted, className }: { code: string; muted?: boolean; className?: string }) {
  return (
    <Image
      src={`/certs/${code.toLowerCase()}.svg`}
      unoptimized
      alt=""
      width={64}
      height={64}
      className={cn("size-8 shrink-0 rounded-full", muted && "opacity-60", className)}
    />
  );
}
