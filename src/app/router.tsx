import { createBrowserRouter } from "react-router";
import { MultiStepFormPage } from "../features/multi-step/MultiStepFormPage";
import { TasksPage } from "../features/tasks/TasksPage";
import { RootLayout } from "../layouts/RootLayout";
import { HomePage } from "../pages/HomePage";
import { NotFoundPage } from "../pages/NotFoundPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "tasks",
        element: <TasksPage />,
      },
      {
        path: "multi-step",
        element: <MultiStepFormPage />,
      },
      {
        path: "*",
        element: <NotFoundPage />,
      },
    ],
  },
]);
