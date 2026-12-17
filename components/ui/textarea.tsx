import * as React from "react";
import { cn } from "@/lib/utils";

const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.ComponentProps<"textarea">
>(({ className, ...props }, ref) => {
  return (
    <textarea
      className={cn(
        "flex min-h-[100px] w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-neutral-100 placeholder:text-neutral-500 shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-orange-500/40 focus:border-orange-500/60 focus:bg-white/[0.08] disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      ref={ref}
      {...props}
    />
  );
});
Textarea.displayName = "Textarea";

export { Textarea };
