import { Suspense, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { useRouteMeta } from "@/app/router/useRouteMeta";
import { ErrorBoundary } from "@/shared/components/feedback/ErrorBoundary";
import { PageLoader } from "@/shared/components/feedback/PageLoader";
import { AppHeader } from "./AppHeader";
import { AppSidebar } from "./AppSidebar";
import { InnerSidebar } from "./InnerSidebar";
import { InnerSidebarContent } from "./InnerSidebarContent";
import { InnerSidebarProvider } from "./InnerSidebarProvider";
import { InnerSidebarRailToggle } from "./InnerSidebarRailToggle";
import { MobileNavDrawer } from "./MobileNavDrawer";
import { NAV_ITEMS } from "./nav-data";
import { PageHeader } from "./PageHeader";
import { PageHeaderActions } from "./PageHeaderActions";
import "./layout.css";

/**
 * reui's inset layout, used as the layout route for every in-app page. The
 * rail sits on the page background; the header, inner sidebar and page live
 * inside one bordered, rounded card. Breadcrumbs and the active section come
 * from the route registry, not from parsing the URL.
 */
export function AppShell() {
  const location = useLocation();
  const meta = useRouteMeta();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const activeSection = meta.section;
  const sectionLabel =
    NAV_ITEMS.find((item) => item.id === activeSection)?.label ?? "";
  const segment = `/${location.pathname.split("/")[1] ?? ""}`;

  return (
    <InnerSidebarProvider>
      <div className="app-shell">
        <AppSidebar activeSection={activeSection} />
        <InnerSidebarRailToggle />

        <main className="app-shell__inset">
          <AppHeader onMenuClick={() => setMobileNavOpen(true)} />

          <div className="app-shell__body">
            <InnerSidebar label={sectionLabel}>
              <InnerSidebarContent activeSection={activeSection} />
            </InnerSidebar>

            <div className="app-shell__content">
              {meta.hidePageHeader ? null : (
                <div className="app-shell__page-header">
                  <PageHeader
                    crumbs={["Home", sectionLabel, ...meta.trail].filter(Boolean)}
                    actions={<PageHeaderActions segment={segment} />}
                  />
                </div>
              )}

              {/* Keyed by path: a crash on one page clears when you leave it. */}
              <ErrorBoundary key={location.pathname}>
                <Suspense fallback={<PageLoader />}>
                  <Outlet />
                </Suspense>
              </ErrorBoundary>
            </div>
          </div>
        </main>
      </div>

      <MobileNavDrawer
        open={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
        activeSection={activeSection}
      />
    </InnerSidebarProvider>
  );
}