import { jsx as n } from "react/jsx-runtime";
import { useState as m, useEffect as c } from "react";
import { Toaster as i } from "sonner";
const p = ({ ...r }) => {
  const [o, t] = m("system");
  return c(() => {
    const s = document.documentElement.classList.contains("dark");
    t(s ? "dark" : "light");
    const e = new MutationObserver(() => {
      const a = document.documentElement.classList.contains("dark");
      t(a ? "dark" : "light");
    });
    return e.observe(document.documentElement, {
      attributes: !0,
      attributeFilter: ["class"]
    }), () => e.disconnect();
  }, []), /* @__PURE__ */ n(
    i,
    {
      theme: o,
      className: "toaster group",
      style: {
        "--normal-bg": "var(--popover)",
        "--normal-text": "var(--popover-foreground)",
        "--normal-border": "var(--border)"
      },
      ...r
    }
  );
};
export {
  p as Toaster
};
