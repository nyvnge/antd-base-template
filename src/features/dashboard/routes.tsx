import { lazy } from "react";
import type { AppRoute } from "@/app/router/types";

const OverviewPage = lazy(() =>
  import("./pages/OverviewPage").then((m) => ({ default: m.OverviewPage })),
);

export const routes: readonly AppRoute[] = [
  {
    key: "/dashboard",
    name: "Overview",
    section: "dashboard",
    element: <OverviewPage />,
  },
];
