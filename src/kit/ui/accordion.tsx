import * as React from "react";
import * as A from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { cn } from "../lib/utils";
export const Accordion = A.Root;
export const AccordionItem = React.forwardRef<HTMLDivElement, React.ComponentPropsWithoutRef<typeof A.Item>>(({ className, ...p }, ref) => (
  <A.Item ref={ref} className={cn("border-b border-border", className)} {...p} />
));
AccordionItem.displayName = "AccordionItem";
export const AccordionTrigger = React.forwardRef<HTMLButtonElement, React.ComponentPropsWithoutRef<typeof A.Trigger>>(({ className, children, ...p }, ref) => (
  <A.Header className="flex">
    <A.Trigger
      ref={ref}
      className={cn("flex flex-1 items-center justify-between gap-4 py-4 text-start font-semibold [&[data-state=open]>svg]:rotate-180", className)}
      {...p}
    >
      {children}
      <ChevronDown className="h-4 w-4 shrink-0 transition-transform" />
    </A.Trigger>
  </A.Header>
));
AccordionTrigger.displayName = "AccordionTrigger";
export const AccordionContent = React.forwardRef<HTMLDivElement, React.ComponentPropsWithoutRef<typeof A.Content>>(({ className, children, ...p }, ref) => (
  <A.Content ref={ref} className="overflow-hidden text-sm text-muted-foreground" {...p}>
    <div className={cn("pb-4", className)}>{children}</div>
  </A.Content>
));
AccordionContent.displayName = "AccordionContent";
