import { lazy } from "react";
import type { AppRoute } from "@/app/router/types";

const ExampleListPage = lazy(() =>
  import("./pages/ExampleListPage").then((m) => ({
    default: m.ExampleListPage,
  })),
);
const ExampleCreatePage = lazy(() =>
  import("./pages/ExampleCreatePage").then((m) => ({
    default: m.ExampleCreatePage,
  })),
);

export const routes: readonly AppRoute[] = [
  {
    key: "/workspace/example",
    name: "Example Module",
    section: "workspace",
    children: [
      {
        key: "/workspace/example",
        name: "List",
        element: <ExampleListPage />,
      },
      {
        key: "/workspace/example/new",
        name: "Create New",
        element: <ExampleCreatePage />,
      },
    ],
  },
];
