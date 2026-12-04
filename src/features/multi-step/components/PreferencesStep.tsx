import { Checkbox, Radio } from "@mantine/core";
import { cx } from "../../../shared/lib/cx";
import { fieldLabelClasses } from "../../../shared/ui/classes";
import { plans } from "../constants";
import type { FormApi } from "../types";

type PreferencesStepProps = {
  form: FormApi;
};

export function PreferencesStep({ form }: PreferencesStepProps) {
  return (
    <div className="mt-5 flex flex-col gap-5">
      <Radio.Group
        label="Plan"
        description="Choose the plan that fits your team"
        classNames={{ label: fieldLabelClasses }}
        {...form.getInputProps("plan")}
      >
        <div className="mt-2 grid gap-2 sm:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.value}
              onClick={() => form.setFieldValue("plan", plan.value)}
              className={cx(
                "flex cursor-pointer items-center gap-3 rounded-brutal border-2 bg-paper px-4 py-3 transition-colors",
                form.values.plan === plan.value
                  ? "border-ink shadow-brutal-sm"
                  : "border-line",
              )}
            >
              <Radio value={plan.value} label={plan.label} />
              <span className="ml-auto text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                {plan.hint}
              </span>
            </div>
          ))}
        </div>
      </Radio.Group>

      <Checkbox
        label="Email me product updates"
        description="Occasional updates, no spam."
        {...form.getInputProps("newsletter", { type: "checkbox" })}
      />
      <Checkbox
        label="I accept the terms and privacy policy"
        {...form.getInputProps("terms", { type: "checkbox" })}
      />
    </div>
  );
}
