import { clsx as t } from "clsx";
import { twMerge as e } from "tailwind-merge";
function f(...r) {
  return e(t(r));
}
function o(r) {
  if (!r.trim()) return !1;
  try {
    return new URL(r), !0;
  } catch {
    return !1;
  }
}
export {
  f as cn,
  o as isValidUrl
};
