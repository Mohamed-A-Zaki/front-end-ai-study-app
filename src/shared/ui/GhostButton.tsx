import { Button, type ButtonProps } from "@mantine/core";
import type { ComponentPropsWithoutRef } from "react";
import { cx } from "../lib/cx";
import { ghostButtonClasses } from "./classes";

type GhostButtonProps = ButtonProps & ComponentPropsWithoutRef<"button">;

export function GhostButton({ className, ...props }: GhostButtonProps) {
  return (
    <Button
      variant="default"
      size="md"
      className={cx(ghostButtonClasses, className)}
      {...props}
    />
  );
}
