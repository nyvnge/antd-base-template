import { useEffect } from "react";
import { config } from "@/app/config";

export function useDocumentTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} | ${config.appName}` : config.appName;
  }, [title]);
}

/**
 * Component form, for setting a title from outside the page (the router does
 * this from each route's `name`). A page that calls useDocumentTitle itself
 * still wins, because its effect runs after this one.
 */
export function DocumentTitle({ title }: { readonly title: string }) {
  useDocumentTitle(title);
  return null;
}
