import { ActionIcon, Tooltip, type ActionIconProps } from "@mantine/core";
import type { ComponentPropsWithoutRef } from "react";
import { cx } from "../lib/cx";
import { dangerIconActionClasses, iconActionClasses } from "./classes";

type IconActionTone = "default" | "danger";

const toneClasses: Record<IconActionTone, string> = {
  default: iconActionClasses,
  danger: dangerIconActionClasses,
};

type IconActionProps = ActionIconProps &
  ComponentPropsWithoutRef<"button"> & {
    label: string;
    ariaLabel?: string;
    tone?: IconActionTone;
  };

export function IconAction({
  label,
  ariaLabel = label,
  tone = "default",
  children,
  className,
  ...props
}: IconActionProps) {
  return (
    <Tooltip label={label} withArrow>
      <ActionIcon
        variant="default"
        size="md"
        aria-label={ariaLabel}
        className={cx(toneClasses[tone], className)}
        {...props}
      >
        {children}
      </ActionIcon>
    </Tooltip>
  );
}
