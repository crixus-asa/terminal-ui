import { jsx as t, jsxs as f } from "react/jsx-runtime";
import { useMemo as M, useState as N, useCallback as y, useEffect as I, useContext as E, createContext as D } from "react";
import { Slot as g } from "@radix-ui/react-slot";
import { cva as T } from "class-variance-authority";
import { PanelLeft as B } from "lucide-react";
import { useIsMobile as A } from "../../hooks/use-mobile.js";
import { cn as r } from "../../utils.js";
import { Button as O } from "./button.js";
import { Input as R } from "./input.js";
import { Separator as H } from "./separator.js";
import { Sheet as K, SheetContent as j, SheetHeader as G, SheetTitle as L, SheetDescription as $ } from "./sheet.js";
import { Skeleton as _ } from "./skeleton.js";
import { Tooltip as P, TooltipTrigger as V, TooltipContent as W, TooltipProvider as q } from "./tooltip.js";
const F = "sidebar_state", U = 3600 * 24 * 7, X = "16rem", Y = "18rem", J = "3rem", Q = "b", k = D(null);
function w() {
  const a = E(k);
  if (!a)
    throw new Error("useSidebar must be used within a SidebarProvider.");
  return a;
}
function fe({
  defaultOpen: a = !0,
  open: e,
  onOpenChange: i,
  className: n,
  style: o,
  children: l,
  ...p
}) {
  const s = A(), [b, u] = N(!1), [h, z] = N(a), m = e ?? h, v = y(
    (d) => {
      const c = typeof d == "function" ? d(m) : d;
      i ? i(c) : z(c), document.cookie = `${F}=${c}; path=/; max-age=${U}`;
    },
    [i, m]
  ), x = y(() => s ? u((d) => !d) : v((d) => !d), [s, v, u]);
  I(() => {
    const d = (c) => {
      c.key === Q && (c.metaKey || c.ctrlKey) && (c.preventDefault(), x());
    };
    return window.addEventListener("keydown", d), () => window.removeEventListener("keydown", d);
  }, [x]);
  const S = m ? "expanded" : "collapsed", C = M(
    () => ({
      state: S,
      open: m,
      setOpen: v,
      isMobile: s,
      openMobile: b,
      setOpenMobile: u,
      toggleSidebar: x
    }),
    [S, m, v, s, b, u, x]
  );
  return /* @__PURE__ */ t(k.Provider, { value: C, children: /* @__PURE__ */ t(q, { delayDuration: 0, children: /* @__PURE__ */ t(
    "div",
    {
      "data-slot": "sidebar-wrapper",
      style: {
        "--sidebar-width": X,
        "--sidebar-width-icon": J,
        ...o
      },
      className: r(
        "group/sidebar-wrapper has-data-[variant=inset]:bg-sidebar flex min-h-svh w-full",
        n
      ),
      ...p,
      children: l
    }
  ) }) });
}
function pe({
  side: a = "left",
  variant: e = "sidebar",
  collapsible: i = "offcanvas",
  className: n,
  children: o,
  ...l
}) {
  const { isMobile: p, state: s, openMobile: b, setOpenMobile: u } = w();
  return i === "none" ? /* @__PURE__ */ t(
    "div",
    {
      "data-slot": "sidebar",
      className: r(
        "bg-sidebar text-sidebar-foreground flex h-full w-(--sidebar-width) flex-col",
        n
      ),
      ...l,
      children: o
    }
  ) : p ? /* @__PURE__ */ t(K, { open: b, onOpenChange: u, ...l, children: /* @__PURE__ */ f(
    j,
    {
      "data-sidebar": "sidebar",
      "data-slot": "sidebar",
      "data-mobile": "true",
      className: "bg-sidebar text-sidebar-foreground w-(--sidebar-width) p-0 [&>button]:hidden",
      style: {
        "--sidebar-width": Y
      },
      side: a,
      children: [
        /* @__PURE__ */ f(G, { className: "sr-only", children: [
          /* @__PURE__ */ t(L, { children: "Sidebar" }),
          /* @__PURE__ */ t($, { children: "Displays the mobile sidebar." })
        ] }),
        /* @__PURE__ */ t("div", { className: "flex h-full w-full flex-col", children: o })
      ]
    }
  ) }) : /* @__PURE__ */ f(
    "div",
    {
      className: "group peer text-sidebar-foreground hidden md:block",
      "data-state": s,
      "data-collapsible": s === "collapsed" ? i : "",
      "data-variant": e,
      "data-side": a,
      "data-slot": "sidebar",
      children: [
        /* @__PURE__ */ t(
          "div",
          {
            "data-slot": "sidebar-gap",
            className: r(
              "relative w-(--sidebar-width) bg-transparent transition-[width] duration-200 ease-linear",
              "group-data-[collapsible=offcanvas]:w-0",
              "group-data-[side=right]:rotate-180",
              e === "floating" || e === "inset" ? "group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4)))]" : "group-data-[collapsible=icon]:w-(--sidebar-width-icon)"
            )
          }
        ),
        /* @__PURE__ */ t(
          "div",
          {
            "data-slot": "sidebar-container",
            className: r(
              "fixed inset-y-0 z-10 hidden h-svh w-(--sidebar-width) transition-[left,right,width] duration-200 ease-linear md:flex",
              a === "left" ? "left-0 group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)]" : "right-0 group-data-[collapsible=offcanvas]:right-[calc(var(--sidebar-width)*-1)]",
              // Adjust the padding for floating and inset variants.
              e === "floating" || e === "inset" ? "p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4))+2px)]" : "group-data-[collapsible=icon]:w-(--sidebar-width-icon) group-data-[side=left]:border-r group-data-[side=right]:border-l",
              n
            ),
            ...l,
            children: /* @__PURE__ */ t(
              "div",
              {
                "data-sidebar": "sidebar",
                "data-slot": "sidebar-inner",
                className: "bg-sidebar group-data-[variant=floating]:border-sidebar-border flex h-full w-full flex-col group-data-[variant=floating]:rounded-lg group-data-[variant=floating]:border group-data-[variant=floating]:shadow-sm",
                children: o
              }
            )
          }
        )
      ]
    }
  );
}
function me({
  className: a,
  onClick: e,
  ...i
}) {
  const { toggleSidebar: n } = w();
  return /* @__PURE__ */ f(
    O,
    {
      "data-sidebar": "trigger",
      "data-slot": "sidebar-trigger",
      variant: "ghost",
      size: "icon",
      className: r("size-7", a),
      onClick: (o) => {
        e == null || e(o), n();
      },
      ...i,
      children: [
        /* @__PURE__ */ t(B, {}),
        /* @__PURE__ */ t("span", { className: "sr-only", children: "Toggle Sidebar" })
      ]
    }
  );
}
function ge({ className: a, ...e }) {
  const { toggleSidebar: i } = w();
  return /* @__PURE__ */ t(
    "button",
    {
      "data-sidebar": "rail",
      "data-slot": "sidebar-rail",
      "aria-label": "Toggle Sidebar",
      tabIndex: -1,
      onClick: i,
      title: "Toggle Sidebar",
      className: r(
        "hover:after:bg-sidebar-border absolute inset-y-0 z-20 hidden w-4 -translate-x-1/2 transition-[transform,left,right,background-color] duration-220 ease-out group-data-[side=left]:-right-4 group-data-[side=right]:left-0 after:absolute after:inset-y-0 after:left-1/2 after:w-[2px] sm:flex",
        "in-data-[side=left]:cursor-w-resize in-data-[side=right]:cursor-e-resize",
        "[[data-side=left][data-state=collapsed]_&]:cursor-e-resize [[data-side=right][data-state=collapsed]_&]:cursor-w-resize",
        "hover:group-data-[collapsible=offcanvas]:bg-sidebar group-data-[collapsible=offcanvas]:translate-x-0 group-data-[collapsible=offcanvas]:after:left-full",
        "[[data-side=left][data-collapsible=offcanvas]_&]:-right-2",
        "[[data-side=right][data-collapsible=offcanvas]_&]:-left-2",
        a
      ),
      ...e
    }
  );
}
function he({ className: a, ...e }) {
  return /* @__PURE__ */ t(
    "main",
    {
      "data-slot": "sidebar-inset",
      className: r(
        "bg-background relative flex w-full flex-1 flex-col",
        "md:peer-data-[variant=inset]:m-2 md:peer-data-[variant=inset]:ml-0 md:peer-data-[variant=inset]:rounded-xl md:peer-data-[variant=inset]:shadow-sm md:peer-data-[variant=inset]:peer-data-[state=collapsed]:ml-2",
        a
      ),
      ...e
    }
  );
}
function ve({
  className: a,
  ...e
}) {
  return /* @__PURE__ */ t(
    R,
    {
      "data-slot": "sidebar-input",
      "data-sidebar": "input",
      className: r("bg-background h-8 w-full shadow-none", a),
      ...e
    }
  );
}
function xe({ className: a, ...e }) {
  return /* @__PURE__ */ t(
    "div",
    {
      "data-slot": "sidebar-header",
      "data-sidebar": "header",
      className: r("flex flex-col gap-2 p-2", a),
      ...e
    }
  );
}
function we({ className: a, ...e }) {
  return /* @__PURE__ */ t(
    "div",
    {
      "data-slot": "sidebar-footer",
      "data-sidebar": "footer",
      className: r("flex flex-col gap-2 p-2", a),
      ...e
    }
  );
}
function Se({
  className: a,
  ...e
}) {
  return /* @__PURE__ */ t(
    H,
    {
      "data-slot": "sidebar-separator",
      "data-sidebar": "separator",
      className: r("bg-sidebar-border mx-2 w-auto", a),
      ...e
    }
  );
}
function Ne({ className: a, ...e }) {
  return /* @__PURE__ */ t(
    "div",
    {
      "data-slot": "sidebar-content",
      "data-sidebar": "content",
      className: r(
        "flex min-h-0 flex-1 flex-col gap-2 overflow-auto group-data-[collapsible=icon]:overflow-hidden",
        a
      ),
      ...e
    }
  );
}
function ye({ className: a, ...e }) {
  return /* @__PURE__ */ t(
    "div",
    {
      "data-slot": "sidebar-group",
      "data-sidebar": "group",
      className: r("relative flex w-full min-w-0 flex-col p-2", a),
      ...e
    }
  );
}
function _e({
  className: a,
  asChild: e = !1,
  ...i
}) {
  return /* @__PURE__ */ t(
    e ? g : "div",
    {
      "data-slot": "sidebar-group-label",
      "data-sidebar": "group-label",
      className: r(
        "text-sidebar-foreground/70 ring-sidebar-ring flex h-8 shrink-0 items-center rounded-md px-2 text-xs font-medium outline-hidden transition-[margin,opacity] duration-200 ease-linear focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0",
        "group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0",
        a
      ),
      ...i
    }
  );
}
function Me({
  className: a,
  asChild: e = !1,
  ...i
}) {
  return /* @__PURE__ */ t(
    e ? g : "button",
    {
      "data-slot": "sidebar-group-action",
      "data-sidebar": "group-action",
      className: r(
        "text-sidebar-foreground ring-sidebar-ring hover:bg-sidebar-accent hover:text-sidebar-accent-foreground absolute top-3.5 right-3 flex aspect-square w-5 items-center justify-center rounded-md p-0 outline-hidden transition-transform focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0",
        // Increases the hit area of the button on mobile.
        "after:absolute after:-inset-2 md:after:hidden",
        "group-data-[collapsible=icon]:hidden",
        a
      ),
      ...i
    }
  );
}
function ke({
  className: a,
  ...e
}) {
  return /* @__PURE__ */ t(
    "div",
    {
      "data-slot": "sidebar-group-content",
      "data-sidebar": "group-content",
      className: r("w-full text-sm", a),
      ...e
    }
  );
}
function ze({ className: a, ...e }) {
  return /* @__PURE__ */ t(
    "ul",
    {
      "data-slot": "sidebar-menu",
      "data-sidebar": "menu",
      className: r("flex w-full min-w-0 flex-col gap-1", a),
      ...e
    }
  );
}
function Ce({ className: a, ...e }) {
  return /* @__PURE__ */ t(
    "li",
    {
      "data-slot": "sidebar-menu-item",
      "data-sidebar": "menu-item",
      className: r("group/menu-item relative", a),
      ...e
    }
  );
}
const Z = T(
  "peer/menu-button flex w-full items-center gap-2 overflow-hidden rounded-md p-2 text-left text-sm outline-hidden ring-sidebar-ring transition-[width,height,padding] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 group-has-data-[sidebar=menu-action]/menu-item:pr-8 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[active=true]:bg-sidebar-accent data-[active=true]:font-medium data-[active=true]:text-sidebar-accent-foreground data-[state=open]:hover:bg-sidebar-accent data-[state=open]:hover:text-sidebar-accent-foreground group-data-[collapsible=icon]:size-8! group-data-[collapsible=icon]:p-2! [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
        outline: "bg-background shadow-[0_0_0_1px_hsl(var(--sidebar-border))] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground hover:shadow-[0_0_0_1px_hsl(var(--sidebar-accent))]"
      },
      size: {
        default: "h-8 text-sm",
        sm: "h-7 text-xs",
        lg: "h-12 text-sm group-data-[collapsible=icon]:p-0!"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);
function Ie({
  asChild: a = !1,
  isActive: e = !1,
  variant: i = "default",
  size: n = "default",
  tooltip: o,
  className: l,
  ...p
}) {
  const s = a ? g : "button", { isMobile: b, state: u } = w(), h = /* @__PURE__ */ t(
    s,
    {
      "data-slot": "sidebar-menu-button",
      "data-sidebar": "menu-button",
      "data-size": n,
      "data-active": e,
      className: r(Z({ variant: i, size: n }), l),
      ...p
    }
  );
  return o ? (typeof o == "string" && (o = {
    children: o
  }), /* @__PURE__ */ f(P, { children: [
    /* @__PURE__ */ t(V, { asChild: !0, children: h }),
    /* @__PURE__ */ t(
      W,
      {
        side: "right",
        align: "center",
        hidden: u !== "collapsed" || b,
        ...o
      }
    )
  ] })) : h;
}
function Ee({
  className: a,
  asChild: e = !1,
  showOnHover: i = !1,
  ...n
}) {
  return /* @__PURE__ */ t(
    e ? g : "button",
    {
      "data-slot": "sidebar-menu-action",
      "data-sidebar": "menu-action",
      className: r(
        "text-sidebar-foreground ring-sidebar-ring hover:bg-sidebar-accent hover:text-sidebar-accent-foreground peer-hover/menu-button:text-sidebar-accent-foreground absolute top-1.5 right-1 flex aspect-square w-5 items-center justify-center rounded-md p-0 outline-hidden transition-transform focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0",
        // Increases the hit area of the button on mobile.
        "after:absolute after:-inset-2 md:after:hidden",
        "peer-data-[size=sm]/menu-button:top-1",
        "peer-data-[size=default]/menu-button:top-1.5",
        "peer-data-[size=lg]/menu-button:top-2.5",
        "group-data-[collapsible=icon]:hidden",
        i && "peer-data-[active=true]/menu-button:text-sidebar-accent-foreground group-focus-within/menu-item:opacity-100 group-hover/menu-item:opacity-100 data-[state=open]:opacity-100 md:opacity-0",
        a
      ),
      ...n
    }
  );
}
function De({
  className: a,
  ...e
}) {
  return /* @__PURE__ */ t(
    "div",
    {
      "data-slot": "sidebar-menu-badge",
      "data-sidebar": "menu-badge",
      className: r(
        "text-sidebar-foreground pointer-events-none absolute right-1 flex h-5 min-w-5 items-center justify-center rounded-md px-1 text-xs font-medium tabular-nums select-none",
        "peer-hover/menu-button:text-sidebar-accent-foreground peer-data-[active=true]/menu-button:text-sidebar-accent-foreground",
        "peer-data-[size=sm]/menu-button:top-1",
        "peer-data-[size=default]/menu-button:top-1.5",
        "peer-data-[size=lg]/menu-button:top-2.5",
        "group-data-[collapsible=icon]:hidden",
        a
      ),
      ...e
    }
  );
}
function Te({
  className: a,
  showIcon: e = !1,
  ...i
}) {
  const n = M(() => `${Math.floor(Math.random() * 40) + 50}%`, []);
  return /* @__PURE__ */ f(
    "div",
    {
      "data-slot": "sidebar-menu-skeleton",
      "data-sidebar": "menu-skeleton",
      className: r("flex h-8 items-center gap-2 rounded-md px-2", a),
      ...i,
      children: [
        e && /* @__PURE__ */ t(
          _,
          {
            className: "size-4 rounded-md",
            "data-sidebar": "menu-skeleton-icon"
          }
        ),
        /* @__PURE__ */ t(
          _,
          {
            className: "h-4 max-w-(--skeleton-width) flex-1",
            "data-sidebar": "menu-skeleton-text",
            style: {
              "--skeleton-width": n
            }
          }
        )
      ]
    }
  );
}
function Be({ className: a, ...e }) {
  return /* @__PURE__ */ t(
    "ul",
    {
      "data-slot": "sidebar-menu-sub",
      "data-sidebar": "menu-sub",
      className: r(
        "border-sidebar-border mx-3.5 flex min-w-0 translate-x-px flex-col gap-1 border-l px-2.5 py-0.5",
        "group-data-[collapsible=icon]:hidden",
        a
      ),
      ...e
    }
  );
}
function Ae({
  className: a,
  ...e
}) {
  return /* @__PURE__ */ t(
    "li",
    {
      "data-slot": "sidebar-menu-sub-item",
      "data-sidebar": "menu-sub-item",
      className: r("group/menu-sub-item relative", a),
      ...e
    }
  );
}
function Oe({
  asChild: a = !1,
  size: e = "md",
  isActive: i = !1,
  className: n,
  ...o
}) {
  return /* @__PURE__ */ t(
    a ? g : "a",
    {
      "data-slot": "sidebar-menu-sub-button",
      "data-sidebar": "menu-sub-button",
      "data-size": e,
      "data-active": i,
      className: r(
        "text-sidebar-foreground ring-sidebar-ring hover:bg-sidebar-accent hover:text-sidebar-accent-foreground active:bg-sidebar-accent active:text-sidebar-accent-foreground [&>svg]:text-sidebar-accent-foreground flex h-7 min-w-0 -translate-x-px items-center gap-2 overflow-hidden rounded-md px-2 outline-hidden focus-visible:ring-2 disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0",
        "data-[active=true]:bg-sidebar-accent data-[active=true]:text-sidebar-accent-foreground",
        e === "sm" && "text-xs",
        e === "md" && "text-sm",
        "group-data-[collapsible=icon]:hidden",
        n
      ),
      ...o
    }
  );
}
export {
  pe as Sidebar,
  Ne as SidebarContent,
  we as SidebarFooter,
  ye as SidebarGroup,
  Me as SidebarGroupAction,
  ke as SidebarGroupContent,
  _e as SidebarGroupLabel,
  xe as SidebarHeader,
  ve as SidebarInput,
  he as SidebarInset,
  ze as SidebarMenu,
  Ee as SidebarMenuAction,
  De as SidebarMenuBadge,
  Ie as SidebarMenuButton,
  Ce as SidebarMenuItem,
  Te as SidebarMenuSkeleton,
  Be as SidebarMenuSub,
  Oe as SidebarMenuSubButton,
  Ae as SidebarMenuSubItem,
  fe as SidebarProvider,
  ge as SidebarRail,
  Se as SidebarSeparator,
  me as SidebarTrigger,
  w as useSidebar
};
