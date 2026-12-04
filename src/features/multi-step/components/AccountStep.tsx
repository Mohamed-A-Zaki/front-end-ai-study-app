import { PasswordInput, TextInput } from "@mantine/core";
import { fieldClassNames } from "../../../shared/ui/classes";
import type { FormApi } from "../types";

type AccountStepProps = {
  form: FormApi;
};

export function AccountStep({ form }: AccountStepProps) {
  return (
    <div className="mt-5 grid gap-4 sm:grid-cols-2">
      <TextInput
        className="sm:col-span-2"
        label="Full name"
        placeholder="Ada Lovelace"
        classNames={fieldClassNames}
        {...form.getInputProps("fullName")}
      />
      <TextInput
        className="sm:col-span-2"
        label="Email"
        placeholder="ada@example.com"
        type="email"
        classNames={fieldClassNames}
        {...form.getInputProps("email")}
      />
      <PasswordInput
        label="Password"
        placeholder="At least 8 characters"
        classNames={fieldClassNames}
        {...form.getInputProps("password")}
      />
      <PasswordInput
        label="Confirm password"
        placeholder="Repeat password"
        classNames={fieldClassNames}
        {...form.getInputProps("confirmPassword")}
      />
    </div>
  );
}
