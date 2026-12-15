import { jsx as a, jsxs as r } from "react/jsx-runtime";
import * as o from "@radix-ui/react-dialog";
import { X as s } from "lucide-react";
import { cn as n } from "../../utils.js";
import { TerminalCornerBrackets as d } from "./TerminalCornerBrackets.js";
function v({
  ...t
}) {
  return /* @__PURE__ */ a(o.Root, { "data-slot": "dialog", ...t });
}
function h({
  ...t
}) {
  return /* @__PURE__ */ a(o.Trigger, { "data-slot": "dialog-trigger", ...t });
}
function c({
  ...t
}) {
  return /* @__PURE__ */ a(o.Portal, { "data-slot": "dialog-portal", ...t });
}
function g({
  ...t
}) {
  return /* @__PURE__ */ a(o.Close, { "data-slot": "dialog-close", ...t });
}
function f({
  className: t,
  ...e
}) {
  return /* @__PURE__ */ a(
    o.Overlay,
    {
      "data-slot": "dialog-overlay",
      className: n(
        "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50",
        t
      ),
      ...e
    }
  );
}
function b({
  className: t,
  children: e,
  style: i,
  ...l
}) {
  return /* @__PURE__ */ r(c, { "data-slot": "dialog-portal", children: [
    /* @__PURE__ */ a(f, {}),
    /* @__PURE__ */ r(
      o.Content,
      {
        "data-slot": "dialog-content",
        className: n(
          "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid max-h-[calc(100dvh-2rem)] w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 overflow-y-auto p-6 shadow-lg duration-200 sm:max-w-lg",
          t
        ),
        style: {
          background: "var(--comp-modal-bg)",
          border: "1px solid var(--comp-panel-border)",
          clipPath: "var(--clip-xl)",
          fontFamily: "var(--comp-panel-font)",
          boxShadow: "0 0 24px color-mix(in srgb, var(--terminal-color-accent) 12%, transparent)",
          ...i
        },
        ...l,
        children: [
          e,
          /* @__PURE__ */ a(d, {}),
          /* @__PURE__ */ r(g, { className: "ring-offset-background focus:ring-ring data-[state=open]:bg-accent data-[state=open]:text-muted-foreground absolute top-2 right-2 inline-flex size-11 items-center justify-center rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", children: [
            /* @__PURE__ */ a(s, {}),
            /* @__PURE__ */ a("span", { className: "sr-only", children: "Close" })
          ] })
        ]
      }
    )
  ] });
}
function y({ className: t, ...e }) {
  return /* @__PURE__ */ a(
    "div",
    {
      "data-slot": "dialog-header",
      className: n("flex flex-col gap-2 pr-10 text-center sm:text-left", t),
      ...e
    }
  );
}
function D({ className: t, ...e }) {
  return /* @__PURE__ */ a(
    "div",
    {
      "data-slot": "dialog-footer",
      className: n(
        "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
        t
      ),
      ...e
    }
  );
}
function N({
  className: t,
  ...e
}) {
  return /* @__PURE__ */ a(
    o.Title,
    {
      "data-slot": "dialog-title",
      className: n("text-lg leading-none font-semibold", t),
      ...e
    }
  );
}
function w({
  className: t,
  ...e
}) {
  return /* @__PURE__ */ a(
    o.Description,
    {
      "data-slot": "dialog-description",
      className: n("text-muted-foreground text-sm", t),
      ...e
    }
  );
}
export {
  v as Dialog,
  g as DialogClose,
  b as DialogContent,
  w as DialogDescription,
  D as DialogFooter,
  y as DialogHeader,
  f as DialogOverlay,
  c as DialogPortal,
  N as DialogTitle,
  h as DialogTrigger
};
