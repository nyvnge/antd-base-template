import { useMemo } from "react";
import { matchRoutes, useLocation, type RouteObject } from "react-router-dom";
import { appRoutes } from "@/app/routes";
import type { AppRoute, RouteMeta } from "./types";

interface Handle {
  readonly name: string;
  readonly section?: string;
  readonly hidePageHeader?: boolean;
}

function toRouteObjects(
  routes: readonly AppRoute[],
  parentKey?: string,
): RouteObject[] {
  return routes.map((route): RouteObject => {
    const handle: Handle = {
      name: route.name,
      section: route.section,
      hidePageHeader: route.hidePageHeader,
    };
    if (route.children?.length) {
      return {
        path: route.key,
        handle,
        children: toRouteObjects(route.children, route.key),
      };
    }
    if (route.key === parentKey) return { index: true, handle };
    return { path: route.key, handle };
  });
}

const routeObjects = toRouteObjects(appRoutes);

const NOT_FOUND: RouteMeta = {
  trail: ["Page not found"],
  name: "Page not found",
  section: "",
  hidePageHeader: true,
};

export function useRouteMeta(): RouteMeta {
  const location = useLocation();

  return useMemo(() => {
    const matches = matchRoutes(routeObjects, location);
    if (!matches?.length) return NOT_FOUND;

    const handles = matches.map((match) => match.route.handle as Handle);
    const leaf = handles[handles.length - 1];

    return {
      trail: handles.map((handle) => handle.name),
      name: leaf.name,
      // The deepest route that names a section wins; children inherit.
      section:
        [...handles].reverse().find((handle) => handle.section)?.section ?? "",
      hidePageHeader: leaf.hidePageHeader ?? false,
    };
  }, [location]);
}
