import type { ReactNode } from "react";
import { notifications } from "@mantine/notifications";
import {
  IconAlertTriangle,
  IconCheck,
  IconInfoCircle,
} from "@tabler/icons-react";

type NotificationTone = "success" | "info" | "danger";

type NotifyOptions = {
  title: string;
  message: string;
  tone?: NotificationTone;
  icon?: ReactNode;
  autoClose?: number | false;
};

const toneConfig: Record<
  NotificationTone,
  { color: string; icon: ReactNode }
> = {
  success: {
    color: "dark",
    icon: <IconCheck size={18} stroke={2.6} />,
  },
  info: {
    color: "gray",
    icon: <IconInfoCircle size={18} stroke={2.2} />,
  },
  danger: {
    color: "red",
    icon: <IconAlertTriangle size={18} stroke={2.2} />,
  },
};

const notificationClassNames = {
  root: "rounded-brutal border-2 border-ink bg-paper shadow-brutal",
  icon: "rounded-brutal border-2 border-ink",
  title: "text-xs font-black uppercase tracking-[0.16em] text-ink",
  description: "text-sm leading-5 text-muted",
  closeButton:
    "border-2 border-ink bg-paper text-ink shadow-brutal-sm hover:bg-ink hover:text-paper",
};

export function notify({
  title,
  message,
  tone = "success",
  icon,
  autoClose = 4000,
}: NotifyOptions): void {
  const config = toneConfig[tone];

  notifications.show({
    title,
    message,
    color: config.color,
    icon: icon ?? config.icon,
    autoClose,
    withBorder: true,
    classNames: notificationClassNames,
  });
}
