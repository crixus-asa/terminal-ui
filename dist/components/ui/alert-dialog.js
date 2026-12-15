import { jsx as e, jsxs as r } from "react/jsx-runtime";
import * as o from "@radix-ui/react-alert-dialog";
import { cn as l } from "../../utils.js";
import { buttonVariants as n } from "./button.js";
import { TerminalCornerBrackets as d } from "./TerminalCornerBrackets.js";
function x({
  ...t
}) {
  return /* @__PURE__ */ e(o.Root, { "data-slot": "alert-dialog", ...t });
}
function v({
  ...t
}) {
  return /* @__PURE__ */ e(o.Trigger, { "data-slot": "alert-dialog-trigger", ...t });
}
function c({
  ...t
}) {
  return /* @__PURE__ */ e(o.Portal, { "data-slot": "alert-dialog-portal", ...t });
}
function m({
  className: t,
  ...a
}) {
  return /* @__PURE__ */ e(
    o.Overlay,
    {
      "data-slot": "alert-dialog-overlay",
      className: l(
        "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50",
        t
      ),
      ...a
    }
  );
}
function A({
  className: t,
  style: a,
  children: i,
  ...s
}) {
  return /* @__PURE__ */ r(c, { children: [
    /* @__PURE__ */ e(m, {}),
    /* @__PURE__ */ r(
      o.Content,
      {
        "data-slot": "alert-dialog-content",
        className: l(
          "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid max-h-[calc(100dvh-2rem)] w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 overflow-y-auto p-6 shadow-lg duration-200 sm:max-w-lg",
          t
        ),
        style: {
          background: "var(--comp-modal-bg)",
          border: "1px solid var(--comp-panel-border)",
          clipPath: "var(--clip-xl)",
          fontFamily: "var(--comp-panel-font)",
          boxShadow: "0 0 24px color-mix(in srgb, var(--terminal-color-accent) 12%, transparent)",
          ...a
        },
        ...s,
        children: [
          i,
          /* @__PURE__ */ e(d, {})
        ]
      }
    )
  ] });
}
function D({
  className: t,
  ...a
}) {
  return /* @__PURE__ */ e(
    "div",
    {
      "data-slot": "alert-dialog-header",
      className: l("flex flex-col gap-2 text-center sm:text-left", t),
      ...a
    }
  );
}
function b({
  className: t,
  ...a
}) {
  return /* @__PURE__ */ e(
    "div",
    {
      "data-slot": "alert-dialog-footer",
      className: l(
        "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
        t
      ),
      ...a
    }
  );
}
function h({
  className: t,
  ...a
}) {
  return /* @__PURE__ */ e(
    o.Title,
    {
      "data-slot": "alert-dialog-title",
      className: l("text-lg font-semibold", t),
      ...a
    }
  );
}
function y({
  className: t,
  ...a
}) {
  return /* @__PURE__ */ e(
    o.Description,
    {
      "data-slot": "alert-dialog-description",
      className: l("text-muted-foreground text-sm", t),
      ...a
    }
  );
}
function N({
  className: t,
  ...a
}) {
  return /* @__PURE__ */ e(
    o.Action,
    {
      className: l(n(), t),
      ...a
    }
  );
}
function w({
  className: t,
  ...a
}) {
  return /* @__PURE__ */ e(
    o.Cancel,
    {
      className: l(n({ variant: "outline" }), t),
      ...a
    }
  );
}
export {
  x as AlertDialog,
  N as AlertDialogAction,
  w as AlertDialogCancel,
  A as AlertDialogContent,
  y as AlertDialogDescription,
  b as AlertDialogFooter,
  D as AlertDialogHeader,
  m as AlertDialogOverlay,
  c as AlertDialogPortal,
  h as AlertDialogTitle,
  v as AlertDialogTrigger
};
