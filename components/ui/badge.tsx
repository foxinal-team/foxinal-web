import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-neutral-800 text-neutral-200",
        fox:
          "border-orange-500/30 bg-orange-500/10 text-orange-400 font-semibold",
        secondary:
          "border-white/10 bg-white/5 text-neutral-300",
        success:
          "border-emerald-500/30 bg-emerald-500/10 text-emerald-400 font-medium",
        destructive:
          "border-rose-500/30 bg-rose-500/10 text-rose-400 font-medium",
        indigo:
          "border-indigo-500/30 bg-indigo-500/10 text-indigo-400 font-medium",
        outline: "text-neutral-300 border-white/15",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
