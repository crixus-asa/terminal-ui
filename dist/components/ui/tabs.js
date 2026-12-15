import { jsx as n } from "react/jsx-runtime";
import * as a from "@radix-ui/react-tabs";
import { cn as s } from "../../utils.js";
function o({
  className: t,
  ...e
}) {
  return /* @__PURE__ */ n(
    a.Root,
    {
      "data-slot": "tabs",
      className: s("flex flex-col gap-[var(--terminal-space-3)]", t),
      ...e
    }
  );
}
function d({
  className: t,
  ...e
}) {
  return /* @__PURE__ */ n(
    a.List,
    {
      "data-slot": "tabs-list",
      className: s(
        "bg-muted text-muted-foreground inline-flex h-10 w-fit items-center justify-center rounded-none p-[3px]",
        t
      ),
      ...e
    }
  );
}
function c({
  className: t,
  ...e
}) {
  return /* @__PURE__ */ n(
    a.Trigger,
    {
      "data-slot": "tabs-trigger",
      className: s(
        "data-[state=active]:bg-background dark:data-[state=active]:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:outline-ring dark:data-[state=active]:border-input dark:data-[state=active]:bg-input/30 text-foreground dark:text-muted-foreground inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-none border border-transparent px-3 py-1 text-sm font-medium leading-none whitespace-nowrap transition-[color,box-shadow] focus-visible:ring-[3px] focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:shadow-sm [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        t
      ),
      ...e
    }
  );
}
function l({
  className: t,
  ...e
}) {
  return /* @__PURE__ */ n(
    a.Content,
    {
      "data-slot": "tabs-content",
      className: s("flex-1 outline-none", t),
      ...e
    }
  );
}
export {
  o as Tabs,
  l as TabsContent,
  d as TabsList,
  c as TabsTrigger
};
