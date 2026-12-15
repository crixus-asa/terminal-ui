import { jsx as i } from "react/jsx-runtime";
import { cn as t } from "../../utils.js";
function o({ className: r, ...e }) {
  return /* @__PURE__ */ i(
    "textarea",
    {
      "data-slot": "textarea",
      className: t(
        "border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-none border bg-transparent px-3 py-2 text-sm leading-[var(--terminal-line-height-body)] shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
        r
      ),
      ...e
    }
  );
}
export {
  o as Textarea
};
