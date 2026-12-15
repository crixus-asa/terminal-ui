import { ComponentProps, ReactNode } from "react";
type TerminalPanelProps = ComponentProps<"div"> & {
    eyebrow?: ReactNode;
    title?: ReactNode;
    actions?: ReactNode;
};
declare function TerminalPanel({ eyebrow, title, actions, className, style, children, ...props }: TerminalPanelProps): import("react").JSX.Element;
export { TerminalPanel };
