"use client";

import { Popover as PopoverPrimitive } from "@base-ui/react/popover";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const Popover = PopoverPrimitive.Root;
export const PopoverTrigger = PopoverPrimitive.Trigger;
export const PopoverTitle = PopoverPrimitive.Title;

type PopoverContentProps = ComponentProps<typeof PopoverPrimitive.Popup> &
  Pick<ComponentProps<typeof PopoverPrimitive.Positioner>, "anchor" | "align" | "side" | "sideOffset">;

export function PopoverContent({
  anchor, align = "start", side = "bottom", sideOffset = 4, className, ...props
}: PopoverContentProps) {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Positioner className="z-50" anchor={anchor} align={align} side={side} sideOffset={sideOffset} collisionPadding={8}>
        <PopoverPrimitive.Popup
          className={cn("max-h-(--available-height) w-72 max-w-(--available-width) overflow-y-auto rounded-lg border bg-popover text-sm text-popover-foreground shadow-md", className)}
          {...props}
        />
      </PopoverPrimitive.Positioner>
    </PopoverPrimitive.Portal>
  );
}
