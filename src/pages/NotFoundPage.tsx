import { Link } from "react-router";
import { IconArrowLeft } from "@tabler/icons-react";
import { cx } from "../shared/lib/cx";
import { ghostButtonClasses } from "../shared/ui/classes";

export function NotFoundPage() {
  return (
    <section className="ds-panel flex flex-col items-center px-6 py-16 text-center">
      <p className="font-display text-7xl font-black leading-none">404</p>
      <h1 className="mt-4 text-xl font-black tracking-tight">Route not found</h1>
      <p className="mt-2 max-w-sm text-sm leading-6 text-muted">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        to="/"
        className={cx(
          ghostButtonClasses,
          "mt-6 inline-flex items-center justify-center gap-2",
        )}
      >
        <IconArrowLeft size={16} stroke={2.4} />
        Back home
      </Link>
    </section>
  );
}
