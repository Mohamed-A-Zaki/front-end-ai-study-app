import { TextInput, type TextInputProps } from "@mantine/core";
import { cx } from "../lib/cx";
import { fieldClassNames } from "./classes";

export function TextField({ classNames, ...props }: TextInputProps) {
  const mergedClassNames =
    typeof classNames === "function"
      ? classNames
      : {
          ...fieldClassNames,
          ...classNames,
          input: cx(fieldClassNames.input, classNames?.input),
          label: cx(fieldClassNames.label, classNames?.label),
        };

  return <TextInput size="md" classNames={mergedClassNames} {...props} />;
}
