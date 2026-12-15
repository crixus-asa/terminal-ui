import { ComponentProps, ReactNode } from "react";
import { Switch } from "./switch";
type TerminalToggleProps = ComponentProps<typeof Switch> & {
    label?: ReactNode;
    hint?: ReactNode;
};
declare function TerminalToggle({ label, hint, className, id, ...props }: TerminalToggleProps): import("react").JSX.Element;
export { TerminalToggle };
