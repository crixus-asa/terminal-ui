import { ComponentProps, ReactNode } from "react";
import { Input } from "./input";
type TextInputProps = ComponentProps<typeof Input> & {
    label?: ReactNode;
    hint?: ReactNode;
    error?: string;
    containerClassName?: string;
};
declare function TextInput({ label, hint, error, id, containerClassName, className, "aria-describedby": ariaDescribedBy, "aria-invalid": ariaInvalid, ...props }: TextInputProps): import("react").JSX.Element;
export { TextInput };
