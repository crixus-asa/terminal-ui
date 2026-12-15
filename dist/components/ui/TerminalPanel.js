import { jsxs as n, jsx as e } from "react/jsx-runtime";
import { cn as c } from "../../utils.js";
import { TerminalCornerBrackets as o } from "./TerminalCornerBrackets.js";
function f({
  eyebrow: a,
  title: l,
  actions: r,
  className: t,
  style: i,
  children: m,
  ...p
}) {
  const s = {
    border: "1px solid var(--comp-panel-border)",
    background: "var(--comp-panel-bg)",
    fontFamily: "var(--comp-panel-font)",
    clipPath: "var(--clip-xl)",
    ...i
  };
  return /* @__PURE__ */ n(
    "div",
    {
      "data-slot": "terminal-panel",
      className: c(
        "relative flex flex-col gap-[var(--terminal-section-gap)] p-[var(--terminal-panel-padding)]",
        t
      ),
      style: s,
      ...p,
      children: [
        /* @__PURE__ */ e(o, {}),
        (a || l || r) && /* @__PURE__ */ n("header", { className: "flex items-start justify-between gap-3", children: [
          /* @__PURE__ */ n("div", { className: "flex flex-col gap-[var(--terminal-space-1)]", children: [
            a && /* @__PURE__ */ e("span", { className: "text-[length:var(--terminal-font-size-caption)] leading-[var(--terminal-line-height-tight)] uppercase tracking-[0.12em] text-[var(--comp-panel-label)]", children: a }),
            l && /* @__PURE__ */ e("h3", { className: "text-[length:var(--terminal-font-size-body)] leading-[var(--terminal-line-height-tight)] font-semibold text-foreground", children: l })
          ] }),
          r && /* @__PURE__ */ e("div", { className: "flex shrink-0 items-center gap-[var(--terminal-space-2)]", children: r })
        ] }),
        m
      ]
    }
  );
}
export {
  f as TerminalPanel
};
