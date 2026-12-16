"use client";

import { Menu } from "@base-ui/react/menu";
import { Check, ChevronRight } from "lucide-react";
import { isValidElement, type ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const DropdownMenu = Menu.Root;
export const DropdownMenuSub = Menu.SubmenuRoot;
export const DropdownMenuRadioGroup = Menu.RadioGroup;

export function DropdownMenuTrigger({
  asChild, children, ...props
}: ComponentProps<typeof Menu.Trigger> & { asChild?: boolean }) {
  if (asChild && isValidElement(children)) {
    return <Menu.Trigger {...props} render={children} />;
  }
  return <Menu.Trigger {...props}>{children}</Menu.Trigger>;
}

type ContentProps = ComponentProps<typeof Menu.Popup> &
  Pick<ComponentProps<typeof Menu.Positioner>, "align" | "alignOffset" | "side" | "sideOffset">;

export function DropdownMenuContent({
  align = "start", alignOffset, side = "bottom", sideOffset = 4, ...props
}: ContentProps) {
  return (
    <Menu.Portal>
      <Menu.Positioner className="z-50" align={align} alignOffset={alignOffset} side={side} sideOffset={sideOffset}>
        <Menu.Popup {...props} />
      </Menu.Positioner>
    </Menu.Portal>
  );
}

export function DropdownMenuSubContent(props: ContentProps) {
  return <DropdownMenuContent side="right" {...props} />;
}

type Styled<T> = Omit<T, "className"> & { className?: string };

export function DropdownMenuSubTrigger({
  className, children, ...props
}: Styled<ComponentProps<typeof Menu.SubmenuTrigger>>) {
  return (
    <Menu.SubmenuTrigger className={cn("flex items-center gap-1.5 px-1.5 outline-none", className)} {...props}>
      {children}
      <ChevronRight aria-hidden="true" className="ml-auto size-4 shrink-0" />
    </Menu.SubmenuTrigger>
  );
}

export function DropdownMenuItem({ className, ...props }: Styled<ComponentProps<typeof Menu.Item>>) {
  return <Menu.Item className={cn("flex items-center px-1.5 outline-none select-none", className)} {...props} />;
}

export function DropdownMenuRadioItem({ className, children, ...props }: Styled<ComponentProps<typeof Menu.RadioItem>>) {
  return (
    <Menu.RadioItem className={cn("flex items-center justify-between gap-2 outline-none select-none", className)} {...props}>
      {children}
      <Menu.RadioItemIndicator aria-hidden="true">
        <Check className="size-4" />
      </Menu.RadioItemIndicator>
    </Menu.RadioItem>
  );
}

export function DropdownMenuSeparator({ className, ...props }: Styled<ComponentProps<typeof Menu.Separator>>) {
  return <Menu.Separator className={cn("my-1 h-px", className)} {...props} />;
}
