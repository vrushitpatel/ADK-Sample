import * as React from "react";

import { cn } from "./../../utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive bg-neutral-800/60 backdrop-blur-sm flex field-sizing-content min-h-16 w-full rounded-md border border-neutral-700/50 px-3 py-2 text-base shadow-lg shadow-purple-900/10 transition-[color,box-shadow,border] outline-none focus-visible:ring-[3px] focus-visible:border-purple-500/50 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        className
      )}
      {...props}
    />
  );
}

export { Textarea };
