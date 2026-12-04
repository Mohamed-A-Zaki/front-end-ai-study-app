import { IconArrowLeft, IconArrowRight, IconCheck } from "@tabler/icons-react";
import { GhostButton } from "../../../shared/ui/GhostButton";
import { PrimaryButton } from "../../../shared/ui/PrimaryButton";

type FormActionsProps = {
  active: number;
  lastStep: number;
  onBack: () => void;
  onNext: () => void;
};

export function FormActions({
  active,
  lastStep,
  onBack,
  onNext,
}: FormActionsProps) {
  return (
    <div className="mt-8 flex flex-col-reverse gap-2 border-t-2 border-ink pt-5 sm:flex-row sm:items-center sm:justify-between">
      <GhostButton
        type="button"
        onClick={onBack}
        disabled={active === 0}
        leftSection={<IconArrowLeft size={16} stroke={2.4} />}
      >
        Back
      </GhostButton>

      {active < lastStep ? (
        <PrimaryButton
          key="continue"
          type="button"
          onClick={onNext}
          rightSection={<IconArrowRight size={16} stroke={2.4} />}
        >
          Continue
        </PrimaryButton>
      ) : (
        <PrimaryButton
          key="submit"
          type="submit"
          leftSection={<IconCheck size={16} stroke={2.6} />}
        >
          Submit application
        </PrimaryButton>
      )}
    </div>
  );
}
