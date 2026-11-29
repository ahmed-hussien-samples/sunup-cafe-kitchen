import * as React from "react";
import * as T from "@radix-ui/react-tabs";
import { cn } from "../lib/utils";
export const Tabs = T.Root;
export const TabsList = React.forwardRef<HTMLDivElement, React.ComponentPropsWithoutRef<typeof T.List>>(({ className, ...p }, ref) => (
  <T.List ref={ref} className={cn("flex flex-wrap gap-2", className)} {...p} />
));
TabsList.displayName = "TabsList";
export const TabsTrigger = React.forwardRef<HTMLButtonElement, React.ComponentPropsWithoutRef<typeof T.Trigger>>(({ className, ...p }, ref) => (
  <T.Trigger
    ref={ref}
    className={cn(
      "rounded-full border-2 border-foreground px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring data-[state=active]:bg-foreground data-[state=active]:text-background",
      className,
    )}
    {...p}
  />
));
TabsTrigger.displayName = "TabsTrigger";
export const TabsContent = T.Content;
