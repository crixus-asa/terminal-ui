import { jsx as e, jsxs as a } from "react/jsx-runtime";
import * as r from "@radix-ui/react-accordion";
import { ChevronDown as s } from "lucide-react";
import { cn as i } from "../../utils.js";
function m({
  ...o
}) {
  return /* @__PURE__ */ e(r.Root, { "data-slot": "accordion", ...o });
}
function u({
  className: o,
  ...t
}) {
  return /* @__PURE__ */ e(
    r.Item,
    {
      "data-slot": "accordion-item",
      className: i("border-b last:border-b-0", o),
      ...t
    }
  );
}
function f({
  className: o,
  children: t,
  ...n
}) {
  return /* @__PURE__ */ e(r.Header, { className: "flex", children: /* @__PURE__ */ a(
    r.Trigger,
    {
      "data-slot": "accordion-trigger",
      className: i(
        "focus-visible:border-ring focus-visible:ring-ring/50 flex flex-1 items-start justify-between gap-4 rounded-md py-4 text-left text-sm font-medium transition-[color,background-color,border-color] duration-160 ease-out outline-none hover:underline focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 [&[data-state=open]>svg]:rotate-180",
        o
      ),
      ...n,
      children: [
        t,
        /* @__PURE__ */ e(s, { className: "text-muted-foreground pointer-events-none size-4 shrink-0 translate-y-0.5 transition-transform duration-200" })
      ]
    }
  ) });
}
function p({
  className: o,
  children: t,
  ...n
}) {
  return /* @__PURE__ */ e(
    r.Content,
    {
      "data-slot": "accordion-content",
      className: "data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down overflow-hidden text-sm",
      ...n,
      children: /* @__PURE__ */ e("div", { className: i("pt-0 pb-4", o), children: t })
    }
  );
}
export {
  m as Accordion,
  p as AccordionContent,
  u as AccordionItem,
  f as AccordionTrigger
};
