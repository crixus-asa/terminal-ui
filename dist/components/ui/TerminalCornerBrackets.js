import { jsxs as t, Fragment as l, jsx as n } from "react/jsx-runtime";
import { cn as a } from "../../utils.js";
function c({
  className: r,
  color: o = "var(--comp-panel-corner)"
}) {
  const e = { borderColor: o };
  return /* @__PURE__ */ t(l, { children: [
    /* @__PURE__ */ n(
      "span",
      {
        "aria-hidden": "true",
        className: a("terminal-panel-corner terminal-panel-corner--top-right", r),
        style: e
      }
    ),
    /* @__PURE__ */ n(
      "span",
      {
        "aria-hidden": "true",
        className: a("terminal-panel-corner terminal-panel-corner--bottom-left", r),
        style: e
      }
    )
  ] });
}
export {
  c as TerminalCornerBrackets
};
