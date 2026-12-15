import { ComponentProps } from "react";
import * as AvatarPrimitive from "@radix-ui/react-avatar";
declare function Avatar({ className, ...props }: ComponentProps<typeof AvatarPrimitive.Root>): import("react").JSX.Element;
declare function AvatarImage({ className, ...props }: ComponentProps<typeof AvatarPrimitive.Image>): import("react").JSX.Element;
declare function AvatarFallback({ className, ...props }: ComponentProps<typeof AvatarPrimitive.Fallback>): import("react").JSX.Element;
export { Avatar, AvatarImage, AvatarFallback };
