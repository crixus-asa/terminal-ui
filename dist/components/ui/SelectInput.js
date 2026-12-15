import { jsxs as i, jsx as e } from "react/jsx-runtime";
import { useId as I } from "react";
import { cn as n } from "../../utils.js";
import { Select as S, SelectTrigger as v, SelectValue as N, SelectContent as w, SelectItem as $ } from "./select.js";
function F({
  label: r,
  hint: d,
  value: s,
  defaultValue: m,
  placeholder: o = "Select...",
  options: u,
  onValueChange: f,
  disabled: x,
  id: p,
  containerClassName: b,
  triggerClassName: g
}) {
  const h = I().replace(/:/g, ""), l = p ?? `terminal-select-${h}`, c = r ? `${l}-label` : void 0, a = d ? `${l}-hint` : void 0;
  return /* @__PURE__ */ i("div", { className: n("flex min-w-0 flex-col gap-1.5", b), children: [
    r && /* @__PURE__ */ e("label", { id: c, htmlFor: l, className: "text-xs font-medium uppercase tracking-wide text-muted-foreground", children: r }),
    /* @__PURE__ */ i(S, { value: s, defaultValue: m, onValueChange: f, disabled: x, children: [
      /* @__PURE__ */ e(v, { id: l, className: n("w-full", g), "aria-labelledby": c, "aria-describedby": a, children: /* @__PURE__ */ e(N, { placeholder: o }) }),
      /* @__PURE__ */ e(w, { children: u.map((t) => /* @__PURE__ */ e($, { value: t.value, disabled: t.disabled, children: t.label }, t.value)) })
    ] }),
    d && /* @__PURE__ */ e("span", { id: a, className: "text-xs text-muted-foreground", children: d })
  ] });
}
export {
  F as SelectInput
};
