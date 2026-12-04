import { Button, type ButtonProps } from "@mantine/core";
import type { ComponentPropsWithoutRef } from "react";
import { cx } from "../lib/cx";
import {
  dangerButtonClasses,
  primaryButtonClasses,
} from "./classes";

type ButtonTone = "primary" | "danger";

const toneClasses: Record<ButtonTone, string> = {
  primary: primaryButtonClasses,
  danger: dangerButtonClasses,
};

type PrimaryButtonProps = ButtonProps &
  ComponentPropsWithoutRef<"button"> & {
    tone?: ButtonTone;
  };

export function PrimaryButton({
  tone = "primary",
  className,
  ...props
}: PrimaryButtonProps) {
  return (
    <Button size="md" className={cx(toneClasses[tone], className)} {...props} />
  );
}
