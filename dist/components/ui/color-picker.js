import { jsxs as g, jsx as l } from "react/jsx-runtime";
import { useState as m, useRef as P, useEffect as f, useCallback as H } from "react";
import { Button as O } from "./button.js";
import { Input as b } from "./input.js";
import { Label as p } from "./label.js";
import { Popover as _, PopoverTrigger as U, PopoverContent as X } from "./popover.js";
import { Slider as z } from "./slider.js";
import { Palette as E } from "@phosphor-icons/react";
function ee({ color: a, onChange: u, label: T = "Color" }) {
  const [v, G] = m(!1), x = P(null), y = P(null), [h, w] = m({ h: 0, s: 100, v: 100 }), [B, C] = m(!1), [D, M] = m(!1), L = (e, t, r) => {
    e /= 255, t /= 255, r /= 255;
    const s = Math.max(e, t, r), n = Math.min(e, t, r), i = s - n;
    let o = 0;
    i !== 0 && (s === e ? o = (t - r) / i % 6 : s === t ? o = (r - e) / i + 2 : o = (e - t) / i + 4), o = Math.round(o * 60), o < 0 && (o += 360);
    const d = s === 0 ? 0 : Math.round(i / s * 100), c = Math.round(s * 100);
    return { h: o, s: d, v: c };
  }, N = (e, t, r) => {
    e /= 60, t /= 100, r /= 100;
    const s = r * t, n = s * (1 - Math.abs(e % 2 - 1)), i = r - s;
    let o = 0, d = 0, c = 0;
    return e >= 0 && e < 1 ? [o, d, c] = [s, n, 0] : e >= 1 && e < 2 ? [o, d, c] = [n, s, 0] : e >= 2 && e < 3 ? [o, d, c] = [0, s, n] : e >= 3 && e < 4 ? [o, d, c] = [0, n, s] : e >= 4 && e < 5 ? [o, d, c] = [n, 0, s] : e >= 5 && e < 6 && ([o, d, c] = [s, 0, n]), {
      r: Math.round((o + i) * 255),
      g: Math.round((d + i) * 255),
      b: Math.round((c + i) * 255)
    };
  };
  f(() => {
    const e = L(a.r, a.g, a.b);
    w(e);
  }, [a.r, a.g, a.b]);
  const k = H(() => {
    const e = x.current;
    if (!e) return;
    const t = e.getContext("2d");
    if (!t) return;
    const r = e.width, s = e.height;
    t.clearRect(0, 0, r, s);
    const n = N(h.h, 100, 100), i = t.createLinearGradient(0, 0, r, 0);
    i.addColorStop(0, "white"), i.addColorStop(1, `rgb(${n.r}, ${n.g}, ${n.b})`), t.fillStyle = i, t.fillRect(0, 0, r, s);
    const o = t.createLinearGradient(0, 0, 0, s);
    o.addColorStop(0, "rgba(0, 0, 0, 0)"), o.addColorStop(1, "rgba(0, 0, 0, 1)"), t.fillStyle = o, t.fillRect(0, 0, r, s);
    const d = h.s / 100 * r, c = (100 - h.v) / 100 * s;
    t.strokeStyle = "white", t.lineWidth = 2, t.beginPath(), t.arc(d, c, 6, 0, 2 * Math.PI), t.stroke(), t.strokeStyle = "black", t.lineWidth = 1, t.beginPath(), t.arc(d, c, 6, 0, 2 * Math.PI), t.stroke();
  }, [h]), S = H(() => {
    const e = y.current;
    if (!e) return;
    const t = e.getContext("2d");
    if (!t) return;
    const r = e.width, s = e.height;
    t.clearRect(0, 0, r, s);
    const n = t.createLinearGradient(0, 0, r, 0);
    n.addColorStop(0, "hsl(0, 100%, 50%)"), n.addColorStop(0.17, "hsl(60, 100%, 50%)"), n.addColorStop(0.33, "hsl(120, 100%, 50%)"), n.addColorStop(0.5, "hsl(180, 100%, 50%)"), n.addColorStop(0.67, "hsl(240, 100%, 50%)"), n.addColorStop(0.83, "hsl(300, 100%, 50%)"), n.addColorStop(1, "hsl(360, 100%, 50%)"), t.fillStyle = n, t.fillRect(0, 0, r, s);
    const i = h.h / 360 * r;
    t.strokeStyle = "white", t.lineWidth = 3, t.beginPath(), t.moveTo(i, 0), t.lineTo(i, s), t.stroke(), t.strokeStyle = "black", t.lineWidth = 1, t.beginPath(), t.moveTo(i, 0), t.lineTo(i, s), t.stroke();
  }, [h.h]);
  f(() => {
    if (v) {
      const e = setTimeout(() => {
        k(), S();
      }, 50);
      return () => clearTimeout(e);
    }
  }, [v, h]), f(() => {
    k();
  }, [k]), f(() => {
    S();
  }, [S]);
  const $ = (e) => {
    const t = x.current;
    if (!t) return;
    const r = t.getBoundingClientRect(), s = e.clientX - r.left, n = e.clientY - r.top, i = s / r.width * 100, o = 100 - n / r.height * 100, d = { ...h, s: Math.max(0, Math.min(100, i)), v: Math.max(0, Math.min(100, o)) };
    w(d);
    const c = N(d.h, d.s, d.v);
    u({ ...c, a: a.a });
  }, R = (e) => {
    const t = y.current;
    if (!t) return;
    const r = t.getBoundingClientRect(), n = (e.clientX - r.left) / r.width * 360, i = { ...h, h: Math.max(0, Math.min(360, n)) };
    w(i);
    const o = N(i.h, i.s, i.v);
    u({ ...o, a: a.a });
  }, I = (e) => {
    B ? $(e) : D && R(e);
  }, W = [
    { r: 255, g: 0, b: 0, a: 255 },
    // Red
    { r: 255, g: 165, b: 0, a: 255 },
    // Orange
    { r: 255, g: 255, b: 0, a: 255 },
    // Yellow
    { r: 0, g: 255, b: 0, a: 255 },
    // Green
    { r: 0, g: 255, b: 255, a: 255 },
    // Cyan
    { r: 0, g: 0, b: 255, a: 255 },
    // Blue
    { r: 128, g: 0, b: 128, a: 255 },
    // Purple
    { r: 255, g: 192, b: 203, a: 255 },
    // Pink
    { r: 255, g: 255, b: 255, a: 255 },
    // White
    { r: 128, g: 128, b: 128, a: 255 },
    // Gray
    { r: 0, g: 0, b: 0, a: 255 },
    // Black
    { r: 165, g: 42, b: 42, a: 255 }
    // Brown
  ], j = (e) => {
    const t = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(e);
    return t ? {
      r: parseInt(t[1], 16),
      g: parseInt(t[2], 16),
      b: parseInt(t[3], 16),
      a: a.a
    } : null;
  }, A = (e, t, r) => "#" + ((1 << 24) + (e << 16) + (t << 8) + r).toString(16).slice(1);
  return /* @__PURE__ */ g("div", { className: "space-y-2", children: [
    /* @__PURE__ */ l(p, { className: "text-sm text-muted-foreground", children: T }),
    /* @__PURE__ */ g(_, { open: v, onOpenChange: G, children: [
      /* @__PURE__ */ l(U, { asChild: !0, children: /* @__PURE__ */ g(
        O,
        {
          variant: "outline",
          className: "w-full h-12 p-2 flex items-center gap-3 justify-start group",
          children: [
            /* @__PURE__ */ l(
              "div",
              {
                className: "w-8 h-8 rounded border-2 border-border shadow-sm",
                style: {
                  backgroundColor: `rgba(${a.r}, ${a.g}, ${a.b}, ${a.a / 255})`
                }
              }
            ),
            /* @__PURE__ */ g("div", { className: "text-left flex-1", children: [
              /* @__PURE__ */ g("div", { className: "text-sm font-medium text-gray-900 dark:text-white", children: [
                "rgb(",
                a.r,
                ", ",
                a.g,
                ", ",
                a.b,
                ")"
              ] }),
              /* @__PURE__ */ g("div", { className: "text-xs text-gray-500 dark:text-gray-300", children: [
                "Alpha: ",
                Math.round(a.a / 255 * 100),
                "%"
              ] })
            ] }),
            /* @__PURE__ */ l(E, { size: 16, className: "text-gray-400 dark:text-gray-300 group-hover:dark:[filter:drop-shadow(0_0_4px_rgba(255,255,255,0.6))] transition-[filter,opacity] duration-160" })
          ]
        }
      ) }),
      /* @__PURE__ */ l(X, { className: "w-[450px] p-4 bg-[#0f1419] border border-gray-800 shadow-2xl text-white", align: "start", children: /* @__PURE__ */ g("div", { className: "space-y-4", children: [
        /* @__PURE__ */ g("div", { className: "space-y-3", children: [
          /* @__PURE__ */ l(
            "canvas",
            {
              ref: x,
              width: 340,
              height: 160,
              className: "w-full h-40 border border-gray-700 rounded cursor-crosshair",
              style: {
                background: `linear-gradient(to right, white, hsl(${h.h}, 100%, 50%)), linear-gradient(to bottom, transparent, black)`
              },
              onClick: $,
              onMouseDown: (e) => {
                C(!0), $(e);
              },
              onMouseMove: I,
              onMouseUp: () => C(!1),
              onMouseLeave: () => C(!1)
            }
          ),
          /* @__PURE__ */ l(
            "canvas",
            {
              ref: y,
              width: 340,
              height: 24,
              className: "w-full h-6 border border-gray-700 rounded cursor-pointer",
              style: {
                background: `linear-gradient(to right,
                    hsl(0, 100%, 50%),
                    hsl(60, 100%, 50%),
                    hsl(120, 100%, 50%),
                    hsl(180, 100%, 50%),
                    hsl(240, 100%, 50%),
                    hsl(300, 100%, 50%),
                    hsl(360, 100%, 50%))`
              },
              onClick: R,
              onMouseDown: (e) => {
                M(!0), R(e);
              },
              onMouseMove: I,
              onMouseUp: () => M(!1),
              onMouseLeave: () => M(!1)
            }
          )
        ] }),
        /* @__PURE__ */ g("div", { className: "space-y-2", children: [
          /* @__PURE__ */ l(p, { className: "text-xs text-white", children: "Alpha" }),
          /* @__PURE__ */ g("div", { className: "relative", children: [
            /* @__PURE__ */ l(
              "div",
              {
                className: "absolute inset-0 rounded-md",
                style: {
                  background: `
                      repeating-conic-gradient(#ccc 0% 25%, transparent 0% 50%) 50% / 8px 8px,
                      linear-gradient(to right,
                        rgba(${a.r}, ${a.g}, ${a.b}, 0) 0%,
                        rgba(${a.r}, ${a.g}, ${a.b}, 1) 100%)`
                }
              }
            ),
            /* @__PURE__ */ l(
              z,
              {
                value: [a.a],
                onValueChange: ([e]) => u({ ...a, a: e }),
                max: 255,
                min: 0,
                step: 1,
                className: "relative w-full"
              }
            )
          ] }),
          /* @__PURE__ */ g("div", { className: "text-xs text-muted-foreground text-center", children: [
            Math.round(a.a / 255 * 100),
            "%"
          ] })
        ] }),
        /* @__PURE__ */ g("div", { className: "space-y-2", children: [
          /* @__PURE__ */ l(p, { className: "text-xs", children: "Preset Colors" }),
          /* @__PURE__ */ l("div", { className: "grid grid-cols-6 gap-2", children: W.map((e, t) => /* @__PURE__ */ l(
            "button",
            {
              className: "w-8 h-8 rounded border-2 border-gray-700 hover:border-primary transition-colors focus-visible:ring-2 focus-visible:ring-primary",
              style: {
                backgroundColor: `rgb(${e.r}, ${e.g}, ${e.b})`
              },
              onClick: () => u({ ...e, a: a.a })
            },
            t
          )) })
        ] }),
        /* @__PURE__ */ g("div", { className: "space-y-2", children: [
          /* @__PURE__ */ l(p, { className: "text-xs text-white", children: "Manual Input" }),
          /* @__PURE__ */ g("div", { className: "grid grid-cols-4 gap-2", children: [
            /* @__PURE__ */ l(
              b,
              {
                type: "number",
                min: "0",
                max: "255",
                value: a.r,
                onChange: (e) => u({ ...a, r: parseInt(e.target.value) || 0 }),
                placeholder: "R",
                className: "text-sm bg-gray-900 border border-gray-700 text-white focus-visible:ring-2 focus-visible:ring-primary"
              }
            ),
            /* @__PURE__ */ l(
              b,
              {
                type: "number",
                min: "0",
                max: "255",
                value: a.g,
                onChange: (e) => u({ ...a, g: parseInt(e.target.value) || 0 }),
                placeholder: "G",
                className: "text-sm bg-gray-900 border border-gray-700 text-white focus-visible:ring-2 focus-visible:ring-primary"
              }
            ),
            /* @__PURE__ */ l(
              b,
              {
                type: "number",
                min: "0",
                max: "255",
                value: a.b,
                onChange: (e) => u({ ...a, b: parseInt(e.target.value) || 0 }),
                placeholder: "B",
                className: "text-sm bg-gray-900 border border-gray-700 text-white focus-visible:ring-2 focus-visible:ring-primary"
              }
            ),
            /* @__PURE__ */ l(
              b,
              {
                type: "number",
                min: "0",
                max: "255",
                value: a.a,
                onChange: (e) => u({ ...a, a: parseInt(e.target.value) || 0 }),
                placeholder: "A",
                className: "text-sm bg-gray-900 border border-gray-700 text-white focus-visible:ring-2 focus-visible:ring-primary"
              }
            )
          ] }),
          /* @__PURE__ */ l(
            b,
            {
              type: "text",
              value: A(a.r, a.g, a.b),
              onChange: (e) => {
                const t = j(e.target.value);
                t && u(t);
              },
              placeholder: "Hex Color (#RRGGBB)",
              className: "text-sm w-full bg-gray-900 border border-gray-700 text-white focus-visible:ring-2 focus-visible:ring-primary"
            }
          )
        ] })
      ] }) })
    ] })
  ] });
}
export {
  ee as ColorPicker
};
