import { jsx as t } from "react/jsx-runtime";
import { cn as r } from "../../utils.js";
function s({ className: e, ...o }) {
  return /* @__PURE__ */ t(
    "div",
    {
      "data-slot": "skeleton",
      className: r("rounded-md skeleton-shimmer", e),
      ...o
    }
  );
}
export {
  s as Skeleton
};
