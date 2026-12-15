import { ComponentProps } from "react";
import * as PopoverPrimitive from "@radix-ui/react-popover";
declare function Popover({ ...props }: ComponentProps<typeof PopoverPrimitive.Root>): import("react").JSX.Element;
declare function PopoverTrigger({ ...props }: ComponentProps<typeof PopoverPrimitive.Trigger>): import("react").JSX.Element;
declare function PopoverContent({ className, align, sideOffset, ...props }: ComponentProps<typeof PopoverPrimitive.Content>): import("react").JSX.Element;
declare function PopoverAnchor({ ...props }: ComponentProps<typeof PopoverPrimitive.Anchor>): import("react").JSX.Element;
export { Popover, PopoverTrigger, PopoverContent, PopoverAnchor };
