import { Stepper } from "@mantine/core";
import { IconForms } from "@tabler/icons-react";
import { AccountStep } from "./components/AccountStep";
import { FormActions } from "./components/FormActions";
import { PreferencesStep } from "./components/PreferencesStep";
import { ReviewStep } from "./components/ReviewStep";
import { SuccessPanel } from "./components/SuccessPanel";
import { WorkspaceStep } from "./components/WorkspaceStep";
import { useMultiStepForm } from "./useMultiStepForm";

export function MultiStepFormPage() {
  const {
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
  } = useMultiStepForm();

  return (
    <>
      <section className="flex flex-col gap-4">
        <span className="ds-chip w-fit">
          <IconForms size={13} stroke={2.4} />
          Multi-step form
        </span>
        <h1 className="font-display text-5xl font-black leading-[0.95] tracking-tight sm:text-6xl">
          One form.{" "}
          <span className="relative inline-block">
            <span className="relative z-10">Four steps.</span>
            <span className="absolute inset-x-0 bottom-1 z-0 h-3 -rotate-1 bg-ink/15" />
          </span>
        </h1>
        <p className="max-w-xl text-sm leading-6 text-muted sm:text-base">
          Validated step by step with{" "}
          <span className="font-semibold text-ink">@mantine/form</span>. Each
          step must pass its own rules before you can continue.
        </p>
      </section>

      {submitted ? (
        <SuccessPanel values={submitted} onReset={handleReset} />
      ) : (
        <form
          onSubmit={form.onSubmit(
            handleFinalSubmit,
            handleValidationFailure,
          )}
          className="ds-panel p-4 sm:p-6"
          noValidate
        >
          <Stepper
            active={active}
            onStepClick={goToStep}
            allowNextStepsSelect={false}
            size="sm"
          >
            <Stepper.Step label="Account" description="Your details">
              <AccountStep form={form} />
            </Stepper.Step>
            <Stepper.Step label="Workspace" description="Your team">
              <WorkspaceStep form={form} />
            </Stepper.Step>
            <Stepper.Step label="Preferences" description="Plan & updates">
              <PreferencesStep form={form} />
            </Stepper.Step>
            <Stepper.Step label="Review" description="Submit">
              <ReviewStep form={form} />
            </Stepper.Step>
          </Stepper>

          <FormActions
            active={active}
            lastStep={lastStep}
            onBack={goBack}
            onNext={handleNext}
          />
        </form>
      )}
    </>
  );
}
