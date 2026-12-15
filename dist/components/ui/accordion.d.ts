import { ComponentProps } from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
declare function Accordion({ ...props }: ComponentProps<typeof AccordionPrimitive.Root>): import("react").JSX.Element;
declare function AccordionItem({ className, ...props }: ComponentProps<typeof AccordionPrimitive.Item>): import("react").JSX.Element;
declare function AccordionTrigger({ className, children, ...props }: ComponentProps<typeof AccordionPrimitive.Trigger>): import("react").JSX.Element;
declare function AccordionContent({ className, children, ...props }: ComponentProps<typeof AccordionPrimitive.Content>): import("react").JSX.Element;
export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
