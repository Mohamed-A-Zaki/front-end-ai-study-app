import { Modal, type ModalProps } from "@mantine/core";
import { modalClassNames, modalOverlayProps } from "./classes";

export function AppModal({ classNames, overlayProps, ...props }: ModalProps) {
  const mergedClassNames =
    typeof classNames === "function"
      ? classNames
      : { ...modalClassNames, ...classNames };

  return (
    <Modal
      centered
      size="md"
      overlayProps={{ ...modalOverlayProps, ...overlayProps }}
      classNames={mergedClassNames}
      {...props}
    />
  );
}
