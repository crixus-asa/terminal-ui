import type { ButtonHTMLAttributes, ReactNode } from "react";
type TabButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: "primary" | "secondary";
    isActive?: boolean;
    children?: ReactNode;
};
declare function TabButton({ className, variant, isActive, type, ...props }: TabButtonProps): import("react").JSX.Element;
export { TabButton };
