import { jsx as m } from "react/jsx-runtime";
import { useId as u, useContext as d, createContext as c } from "react";
import { Slot as F } from "@radix-ui/react-slot";
import { FormProvider as I, Controller as x, useFormContext as g, useFormState as p } from "react-hook-form";
import { cn as s } from "../../utils.js";
import { Label as v } from "./label.js";
const M = I, l = c(
  {}
), N = ({
  ...e
}) => /* @__PURE__ */ m(l.Provider, { value: { name: e.name }, children: /* @__PURE__ */ m(x, { ...e }) }), a = () => {
  const e = d(l), t = d(f), { getFieldState: r } = g(), o = p({ name: e.name }), n = r(e.name, o);
  if (!e)
    throw new Error("useFormField should be used within <FormField>");
  const { id: i } = t;
  return {
    id: i,
    name: e.name,
    formItemId: `${i}-form-item`,
    formDescriptionId: `${i}-form-item-description`,
    formMessageId: `${i}-form-item-message`,
    ...n
  };
}, f = c(
  {}
);
function w({ className: e, ...t }) {
  const r = u();
  return /* @__PURE__ */ m(f.Provider, { value: { id: r }, children: /* @__PURE__ */ m(
    "div",
    {
      "data-slot": "form-item",
      className: s("grid gap-2", e),
      ...t
    }
  ) });
}
function P({
  className: e,
  ...t
}) {
  const { error: r, formItemId: o } = a();
  return /* @__PURE__ */ m(
    v,
    {
      "data-slot": "form-label",
      "data-error": !!r,
      className: s("data-[error=true]:text-destructive", e),
      htmlFor: o,
      ...t
    }
  );
}
function y({ ...e }) {
  const { error: t, formItemId: r, formDescriptionId: o, formMessageId: n } = a();
  return /* @__PURE__ */ m(
    F,
    {
      "data-slot": "form-control",
      id: r,
      "aria-describedby": t ? `${o} ${n}` : `${o}`,
      "aria-invalid": !!t,
      "aria-errormessage": t ? n : void 0,
      ...e
    }
  );
}
function L({ className: e, ...t }) {
  const { formDescriptionId: r } = a();
  return /* @__PURE__ */ m(
    "p",
    {
      "data-slot": "form-description",
      id: r,
      className: s("text-muted-foreground text-sm", e),
      ...t
    }
  );
}
function j({ className: e, ...t }) {
  const { error: r, formMessageId: o } = a(), n = r ? String((r == null ? void 0 : r.message) ?? "") : t.children;
  return n ? /* @__PURE__ */ m(
    "p",
    {
      "data-slot": "form-message",
      id: o,
      className: s("text-destructive text-sm", e),
      ...t,
      children: n
    }
  ) : null;
}
export {
  M as Form,
  y as FormControl,
  L as FormDescription,
  N as FormField,
  w as FormItem,
  P as FormLabel,
  j as FormMessage,
  a as useFormField
};
