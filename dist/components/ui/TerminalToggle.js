import { jsxs as m, jsx as e } from "react/jsx-runtime";
import { cn as l } from "../../utils.js";
import { Switch as o } from "./switch.js";
function x({ label: r, hint: s, className: n, id: t, ...a }) {
  return /* @__PURE__ */ m("label", { className: "flex items-center justify-between gap-3", htmlFor: t, children: [
    /* @__PURE__ */ m("span", { className: "flex flex-col gap-0.5", children: [
      r && /* @__PURE__ */ e("span", { className: "text-sm font-medium text-foreground", children: r }),
      s && /* @__PURE__ */ e("span", { className: "text-xs text-muted-foreground", children: s })
    ] }),
    /* @__PURE__ */ e(o, { id: t, className: l("shrink-0", n), ...a })
  ] });
}
export {
  x as TerminalToggle
};
