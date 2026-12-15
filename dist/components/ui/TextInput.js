import { jsxs as x, jsx as t } from "react/jsx-runtime";
import { useId as p } from "react";
import { cn as u } from "../../utils.js";
import { Input as f } from "./input.js";
function N({
  label: a,
  hint: i,
  error: e,
  id: d,
  containerClassName: n,
  className: r,
  "aria-describedby": o,
  "aria-invalid": c,
  ...l
}) {
  const s = p(), m = [o, e || i ? s : void 0].filter(Boolean).join(" ") || void 0;
  return /* @__PURE__ */ x("label", { className: u("flex min-w-0 flex-col gap-1.5", n), htmlFor: d, children: [
    a && /* @__PURE__ */ t("span", { className: "text-xs font-medium uppercase tracking-wide text-muted-foreground", children: a }),
    /* @__PURE__ */ t(
      f,
      {
        id: d,
        "aria-describedby": m,
        "aria-invalid": e ? !0 : c,
        className: r,
        ...l
      }
    ),
    e ? /* @__PURE__ */ t("span", { id: s, className: "text-xs text-destructive", children: e }) : i ? /* @__PURE__ */ t("span", { id: s, className: "text-xs text-muted-foreground", children: i }) : null
  ] });
}
export {
  N as TextInput
};
