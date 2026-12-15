import { jsx as t, jsxs as l } from "react/jsx-runtime";
import * as a from "@radix-ui/react-select";
import { Check as d, ChevronDown as i, ChevronUp as c } from "lucide-react";
import { cn as o } from "../../utils.js";
function v({
  ...e
}) {
  return /* @__PURE__ */ t(a.Root, { "data-slot": "select", ...e });
}
function h({
  ...e
}) {
  return /* @__PURE__ */ t(a.Group, { "data-slot": "select-group", ...e });
}
function x({
  ...e
}) {
  return /* @__PURE__ */ t(a.Value, { "data-slot": "select-value", ...e });
}
function b({
  className: e,
  size: r = "default",
  children: s,
  ...n
}) {
  return /* @__PURE__ */ l(
    a.Trigger,
    {
      "data-slot": "select-trigger",
      "data-size": r,
      className: o(
        "border-input data-[placeholder]:text-muted-foreground [&_svg:not([class*='text-'])]:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 dark:hover:bg-input/50 flex w-fit items-center justify-between gap-2 rounded-none border bg-transparent px-3 py-2 text-sm whitespace-nowrap shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 data-[size=default]:h-[var(--terminal-control-height-md)] data-[size=sm]:h-[var(--terminal-control-height-sm)] *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        e
      ),
      ...n,
      children: [
        s,
        /* @__PURE__ */ t(a.Icon, { asChild: !0, children: /* @__PURE__ */ t(i, { className: "size-4 opacity-50" }) })
      ]
    }
  );
}
function w({
  className: e,
  children: r,
  position: s = "popper",
  ...n
}) {
  return /* @__PURE__ */ t(a.Portal, { children: /* @__PURE__ */ l(
    a.Content,
    {
      "data-slot": "select-content",
      className: o(
        "bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 relative z-50 max-h-[var(--radix-select-content-available-height)] min-w-[8rem] origin-[var(--radix-select-content-transform-origin)] overflow-x-hidden overflow-y-auto overscroll-contain rounded-none border shadow-md",
        s === "popper" && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1",
        e
      ),
      position: s,
      ...n,
      children: [
        /* @__PURE__ */ t(u, {}),
        /* @__PURE__ */ t(
          a.Viewport,
          {
            className: o(
              "p-1 overscroll-contain",
              s === "popper" && "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)] scroll-my-1"
            ),
            children: r
          }
        ),
        /* @__PURE__ */ t(p, {})
      ]
    }
  ) });
}
function y({
  className: e,
  ...r
}) {
  return /* @__PURE__ */ t(
    a.Label,
    {
      "data-slot": "select-label",
      className: o("text-muted-foreground px-2 py-1.5 text-xs", e),
      ...r
    }
  );
}
function S({
  className: e,
  children: r,
  ...s
}) {
  return /* @__PURE__ */ l(
    a.Item,
    {
      "data-slot": "select-item",
      className: o(
        "focus:bg-accent focus:text-accent-foreground [&_svg:not([class*='text-'])]:text-muted-foreground relative flex w-full cursor-default items-center gap-2 rounded-none py-1.5 pr-8 pl-2 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2",
        e
      ),
      ...s,
      children: [
        /* @__PURE__ */ t("span", { className: "absolute right-2 flex size-3.5 items-center justify-center", children: /* @__PURE__ */ t(a.ItemIndicator, { children: /* @__PURE__ */ t(d, { className: "size-4" }) }) }),
        /* @__PURE__ */ t(a.ItemText, { children: r })
      ]
    }
  );
}
function z({
  className: e,
  ...r
}) {
  return /* @__PURE__ */ t(
    a.Separator,
    {
      "data-slot": "select-separator",
      className: o("bg-border pointer-events-none -mx-1 my-1 h-px", e),
      ...r
    }
  );
}
function u({
  className: e,
  ...r
}) {
  return /* @__PURE__ */ t(
    a.ScrollUpButton,
    {
      "data-slot": "select-scroll-up-button",
      className: o(
        "flex cursor-default items-center justify-center py-1",
        e
      ),
      ...r,
      children: /* @__PURE__ */ t(c, { className: "size-4" })
    }
  );
}
function p({
  className: e,
  ...r
}) {
  return /* @__PURE__ */ t(
    a.ScrollDownButton,
    {
      "data-slot": "select-scroll-down-button",
      className: o(
        "flex cursor-default items-center justify-center py-1",
        e
      ),
      ...r,
      children: /* @__PURE__ */ t(i, { className: "size-4" })
    }
  );
}
export {
  v as Select,
  w as SelectContent,
  h as SelectGroup,
  S as SelectItem,
  y as SelectLabel,
  p as SelectScrollDownButton,
  u as SelectScrollUpButton,
  z as SelectSeparator,
  b as SelectTrigger,
  x as SelectValue
};
