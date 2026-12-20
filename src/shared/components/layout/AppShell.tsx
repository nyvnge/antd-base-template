import { useMemo, useState, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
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
import { pageLabelFromPathname, sectionFromPathname } from "./route-helpers";
import "./layout.css";

const HAS_OWN_HEADER = new Set<string>([]);

interface AppShellProps {
  readonly children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const location = useLocation();
  const activeSection = useMemo(
    () => sectionFromPathname(location.pathname),
    [location.pathname],
  );
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const sectionLabel =
    NAV_ITEMS.find((item) => item.id === activeSection)?.label ?? "";
  const pageLabel = pageLabelFromPathname(location.pathname);
  const segment = `/${location.pathname.split("/")[1] ?? ""}`;
  const showPageHeader = !HAS_OWN_HEADER.has(segment);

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
              {showPageHeader ? (
                <div className="app-shell__page-header">
                  <PageHeader
                    crumbs={["Home", sectionLabel, pageLabel]}
                    actions={<PageHeaderActions segment={segment} />}
                  />
                </div>
              ) : null}
              {children}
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
