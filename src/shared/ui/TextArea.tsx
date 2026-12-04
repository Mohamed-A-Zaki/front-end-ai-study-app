import { Textarea, type TextareaProps } from "@mantine/core";
import { cx } from "../lib/cx";
import { textAreaClassNames } from "./classes";

export function TextArea({ classNames, ...props }: TextareaProps) {
  const mergedClassNames =
    typeof classNames === "function"
      ? classNames
      : {
          ...textAreaClassNames,
          ...classNames,
          input: cx(textAreaClassNames.input, classNames?.input),
          label: cx(textAreaClassNames.label, classNames?.label),
        };

  return <Textarea size="md" classNames={mergedClassNames} {...props} />;
}
