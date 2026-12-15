import { useState as s, useEffect as r } from "react";
const t = 768;
function c() {
  const [i, o] = s(void 0);
  return r(() => {
    const n = window.matchMedia(`(max-width: ${t - 1}px)`), e = () => o(window.innerWidth < t);
    return n.addEventListener("change", e), e(), () => n.removeEventListener("change", e);
  }, []), !!i;
}
export {
  c as useIsMobile
};
