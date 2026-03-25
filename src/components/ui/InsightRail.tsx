import * as React from "react"
import { cn } from "@/lib/utils"

function InsightRail({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "relative bg-surface-lowest pl-6 pr-8 py-8 border-l-2 border-secondary",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export { InsightRail }
