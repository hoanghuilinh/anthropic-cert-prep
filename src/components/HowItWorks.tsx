"use client";

import { ChevronDown } from "kubai-icons-react/line";
import { Button } from "@/components/ui/button.tsx";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible.tsx";

/** Phần giải thích thu gọn ("Cách tính lịch ôn", "Cách tính mức sẵn sàng"...). */
export function HowItWorks({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Collapsible className="flex flex-col gap-2">
      <CollapsibleTrigger asChild>
        <Button variant="ghost" size="sm" className="group self-start">
          <ChevronDown trigger="parent" data-icon="inline-start" className="transition-transform group-data-[state=open]:rotate-180" aria-hidden />
          {title}
        </Button>
      </CollapsibleTrigger>
      <CollapsibleContent className="rounded-2xl bg-muted/50 px-4 py-3 text-sm text-muted-foreground [&_li]:mt-1 [&_ol]:m-0 [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:m-0 [&_ul]:m-0 [&_ul]:list-disc [&_ul]:pl-5">
        {children}
      </CollapsibleContent>
    </Collapsible>
  );
}
