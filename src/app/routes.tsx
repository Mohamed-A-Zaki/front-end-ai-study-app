import type { RouteObject } from "react-router";
import { AdminPage } from "../features/admin/AdminPage";
import { DashboardPage } from "../features/dashboard/DashboardPage";
import { MultiStepFormPage } from "../features/multi-step/MultiStepFormPage";
import { NotesPage } from "../features/notes/NotesPage";
import { TasksPage } from "../features/tasks/TasksPage";
import { RootLayout } from "../layouts/RootLayout";
import { HomePage } from "../pages/HomePage";
import { NotFoundPage } from "../pages/NotFoundPage";

export const routes: RouteObject[] = [
  {
    path: "/admin",
    element: <AdminPage />,
  },
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "dashboard", element: <DashboardPage /> },
      { path: "tasks", element: <TasksPage /> },
      { path: "notes", element: <NotesPage /> },
      { path: "multi-step", element: <MultiStepFormPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
];
