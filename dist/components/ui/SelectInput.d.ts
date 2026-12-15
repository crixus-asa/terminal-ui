import { ReactNode } from "react";
type SelectInputOption = {
    value: string;
    label: ReactNode;
    disabled?: boolean;
};
type SelectInputProps = {
    label?: ReactNode;
    hint?: ReactNode;
    value?: string;
    defaultValue?: string;
    placeholder?: string;
    options: SelectInputOption[];
    onValueChange?: (value: string) => void;
    disabled?: boolean;
    id?: string;
    containerClassName?: string;
    triggerClassName?: string;
};
declare function SelectInput({ label, hint, value, defaultValue, placeholder, options, onValueChange, disabled, id, containerClassName, triggerClassName, }: SelectInputProps): import("react").JSX.Element;
export { SelectInput };
export type { SelectInputOption };
