import { jsx as e } from "react/jsx-runtime";
import * as t from "@radix-ui/react-switch";
import { cn as r } from "../../utils.js";
function s({
  className: o,
  ...a
}) {
  return /* @__PURE__ */ e(
    t.Root,
    {
      "data-slot": "switch",
      className: r(
        "peer data-[state=checked]:bg-primary data-[state=unchecked]:bg-input focus-visible:border-ring focus-visible:ring-ring/50 dark:data-[state=unchecked]:bg-input/80 relative inline-flex h-6 w-11 shrink-0 items-center rounded-none border border-transparent shadow-xs transition-[background-color,border-color,box-shadow] duration-160 ease-out outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
        o
      ),
      ...a,
      children: /* @__PURE__ */ e(
        t.Thumb,
        {
          "data-slot": "switch-thumb",
          className: r(
            "bg-foreground data-[state=checked]:bg-primary-foreground pointer-events-none absolute left-1 top-1/2 -translate-y-1/2 h-4 w-4 rounded-none ring-0 shadow-sm transition-transform data-[state=checked]:translate-x-5"
          )
        }
      )
    }
  );
}
export {
  s as Switch
};
