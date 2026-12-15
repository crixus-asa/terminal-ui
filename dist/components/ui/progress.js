import { jsx as r } from "react/jsx-runtime";
import * as o from "@radix-ui/react-progress";
import { cn as e } from "../../utils.js";
function n({
  className: a,
  value: s,
  ...t
}) {
  return /* @__PURE__ */ r(
    o.Root,
    {
      "data-slot": "progress",
      className: e(
        "bg-primary/20 relative h-2 w-full overflow-hidden rounded-full",
        a
      ),
      ...t,
      children: /* @__PURE__ */ r(
        o.Indicator,
        {
          "data-slot": "progress-indicator",
          className: "h-full w-full flex-1 transition-transform duration-220 ease-out",
          style: {
            transform: `translateX(-${100 - (s || 0)}%)`,
            background: "var(--progress-fill, var(--primary))"
          }
        }
      )
    }
  );
}
export {
  n as Progress
};
