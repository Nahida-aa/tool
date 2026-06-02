import { fieldContext, Form, formContext, SubmitButton } from "#/components/uix/form/form.tsx";
import { createFormHook } from "@tanstack/solid-form";

export const { useAppForm,  } = createFormHook({
  fieldComponents: {},
  formComponents: {
    Form,
    SubmitButton,
  },
  fieldContext,
  formContext,
})