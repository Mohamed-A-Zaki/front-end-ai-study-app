/* eslint-disable react-refresh/only-export-components */
import { MantineProvider } from "@mantine/core";
import { render, type RenderOptions } from "@testing-library/react";
import type { ReactElement, ReactNode } from "react";
import {
  createMemoryRouter,
  MemoryRouter,
  RouterProvider,
  type RouteObject,
} from "react-router";
import { theme } from "../theme";

type ProvidersProps = {
  children: ReactNode;
};

function Providers({ children }: ProvidersProps) {
  return (
    <MantineProvider theme={theme} forceColorScheme="light">
      {children}
    </MantineProvider>
  );
}

export function renderWithProviders(
  ui: ReactElement,
  options?: Omit<RenderOptions, "wrapper">,
) {
  return render(ui, { wrapper: Providers, ...options });
}

export function renderWithRouter(ui: ReactElement, route = "/") {
  return renderWithProviders(
    <MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>,
  );
}

export function renderRoutes(routes: RouteObject[], initialEntries = ["/"]) {
  const router = createMemoryRouter(routes, { initialEntries });

  return {
    router,
    ...renderWithProviders(<RouterProvider router={router} />),
  };
}
