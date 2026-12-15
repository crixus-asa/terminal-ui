import { ComponentProps } from "react";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";
declare function TooltipProvider({ delayDuration, ...props }: ComponentProps<typeof TooltipPrimitive.Provider>): import("react").JSX.Element;
declare function Tooltip({ ...props }: ComponentProps<typeof TooltipPrimitive.Root>): import("react").JSX.Element;
declare function TooltipTrigger({ ...props }: ComponentProps<typeof TooltipPrimitive.Trigger>): import("react").JSX.Element;
declare function TooltipContent({ className, sideOffset, children, ...props }: ComponentProps<typeof TooltipPrimitive.Content>): import("react").JSX.Element;
export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider };
