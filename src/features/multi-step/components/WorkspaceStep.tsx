import { NumberInput, Select, TextInput } from "@mantine/core";
import { fieldClassNames } from "../../../shared/ui/classes";
import { roles } from "../constants";
import type { FormApi } from "../types";

type WorkspaceStepProps = {
  form: FormApi;
};

export function WorkspaceStep({ form }: WorkspaceStepProps) {
  return (
    <div className="mt-5 grid gap-4 sm:grid-cols-2">
      <TextInput
        className="sm:col-span-2"
        label="Company or team"
        placeholder="Analytical Engines Ltd."
        classNames={fieldClassNames}
        {...form.getInputProps("company")}
      />
      <Select
        label="Role"
        placeholder="Pick a role"
        data={roles}
        classNames={fieldClassNames}
        {...form.getInputProps("role")}
      />
      <NumberInput
        label="Team size"
        min={1}
        max={500}
        clampBehavior="strict"
        classNames={fieldClassNames}
        {...form.getInputProps("teamSize")}
      />
    </div>
  );
}
