import type { ReactNode } from "react";
import { Outlet, Route } from "react-router-dom";
import { ProtectedRoute } from "@/features/auth";
import { DocumentTitle } from "@/shared/hooks/useDocumentTitle";
import type { AppRoute } from "./types";

export function renderRoutes(
  routes: readonly AppRoute[],
  parentKey?: string,
): ReactNode[] {
  return routes.map((route) => {
    if (route.children?.length) {
      return (
        <Route
          key={route.key}
          path={route.key}
          element={
            <ProtectedRoute permission={route.permissions}>
              {route.element ?? <Outlet />}
            </ProtectedRoute>
          }
        >
          {renderRoutes(route.children, route.key)}
        </Route>
      );
    }

    const element = (
      <ProtectedRoute permission={route.permissions}>
        <DocumentTitle title={route.name} />
        {route.element}
      </ProtectedRoute>
    );

    if (route.key === parentKey) {
      return <Route key={`${route.key}#index`} index element={element} />;
    }

    return <Route key={route.key} path={route.key} element={element} />;
  });
}
