interface ColorPickerProps {
    color: {
        r: number;
        g: number;
        b: number;
        a: number;
    };
    onChange: (color: {
        r: number;
        g: number;
        b: number;
        a: number;
    }) => void;
    label?: string;
}
export declare function ColorPicker({ color, onChange, label }: ColorPickerProps): import("react").JSX.Element;
export {};
