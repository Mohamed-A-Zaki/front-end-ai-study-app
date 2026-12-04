import { useState } from "react";
import { useForm } from "@mantine/form";
import { notify } from "../../shared/lib/notify";
import { initialValues, lastStep, stepFields } from "./constants";
import type { FormValues } from "./types";
import { validationRules } from "./validation";

export function useMultiStepForm() {
  const [active, setActive] = useState(0);
  const [submitted, setSubmitted] = useState<FormValues | null>(null);

  const form = useForm<FormValues>({
    initialValues,
    validate: validationRules,
  });

  const goToStep = (step: number) => {
    if (step <= active) setActive(step);
  };

  const goBack = () => {
    setActive((current) => Math.max(0, current - 1));
  };

  const handleNext = () => {
    const fields = stepFields[active];
    if (!fields) return;

    const hasErrors = fields.reduce(
      (invalid, field) => form.validateField(field).hasError || invalid,
      false,
    );

    if (!hasErrors) {
      setActive((current) => Math.min(current + 1, lastStep));
    }
  };

  const handleFinalSubmit = (values: FormValues) => {
    setSubmitted(values);
    setActive(0);
    notify({
      title: "Application submitted",
      message: `Your ${values.plan} workspace details were saved locally.`,
    });
  };

  const handleValidationFailure = (errors: Record<string, unknown>) => {
    const invalidFields = Object.keys(errors);
    const stepIndex = stepFields.findIndex((fields) =>
      fields.some((field) => invalidFields.includes(field)),
    );

    if (stepIndex >= 0) setActive(stepIndex);
  };

  const handleReset = () => {
    form.reset();
    setSubmitted(null);
    setActive(0);
  };

  return {
    active,
    lastStep,
    submitted,
    form,
    goToStep,
    goBack,
    handleNext,
    handleFinalSubmit,
    handleValidationFailure,
    handleReset,
  };
}
