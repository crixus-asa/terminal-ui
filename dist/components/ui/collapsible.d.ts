import * as CollapsiblePrimitive from "@radix-ui/react-collapsible";
import { ComponentProps } from "react";
declare function Collapsible({ ...props }: ComponentProps<typeof CollapsiblePrimitive.Root>): import("react").JSX.Element;
declare function CollapsibleTrigger({ ...props }: ComponentProps<typeof CollapsiblePrimitive.CollapsibleTrigger>): import("react").JSX.Element;
declare function CollapsibleContent({ ...props }: ComponentProps<typeof CollapsiblePrimitive.CollapsibleContent>): import("react").JSX.Element;
export { Collapsible, CollapsibleTrigger, CollapsibleContent };
