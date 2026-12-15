import { jsx as i } from "react/jsx-runtime";
import { cn as a } from "../../utils.js";
function u({ className: t, variant: e = "primary", isActive: r = !1, type: n = "button", ...o }) {
  return /* @__PURE__ */ i(
    "button",
    {
      type: n,
      "data-slot": "button",
      "aria-pressed": r,
      "data-state": r ? "active" : "inactive",
      className: a(
        "clip-btn inline-flex min-h-[var(--terminal-control-height-md)] min-w-0 flex-1 items-center justify-center gap-1.5 border px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors duration-150 outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40",
        r ? "border-primary/50 bg-primary/20 text-primary" : "border-transparent bg-transparent text-muted-foreground hover:text-foreground",
        e === "secondary" && !r && "text-muted-foreground",
        t
      ),
      ...o
    }
  );
}
export {
  u as TabButton
};
