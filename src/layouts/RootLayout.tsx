import { Outlet, ScrollRestoration } from "react-router";
import { AppFooter } from "./AppFooter";
import { AppHeader } from "./AppHeader";

export function RootLayout() {
  return (
    <div className="ds-grid-bg min-h-dvh w-full px-4 py-6 text-ink sm:px-6 sm:py-8">
      <div className="mx-auto flex min-h-[calc(100dvh-3rem)] w-full max-w-4xl flex-col gap-8">
        <AppHeader />
        <main className="flex flex-1 flex-col gap-8">
          <Outlet />
        </main>
        <AppFooter />
      </div>
      <ScrollRestoration />
    </div>
  );
}
