import { useMemo, useState, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { Layout } from "antd";
import { AppHeader } from "./AppHeader";
import { AppSidebar } from "./AppSidebar";
import { InnerSidebar } from "./InnerSidebar";
import { InnerSidebarContent } from "./InnerSidebarContent";
import { InnerSidebarProvider } from "./InnerSidebarProvider";
import { InnerSidebarRailToggle } from "./InnerSidebarRailToggle";
import { PageHeader } from "./PageHeader";
import { PageHeaderActions } from "./PageHeaderActions";
import { NAV_ITEMS } from "./nav-data";
import { pageLabelFromPathname, sectionFromPathname } from "./route-helpers";
import "./layout.css";

const { Content } = Layout;

interface AppShellProps {
  readonly children: ReactNode;
}

/**
 * Routes that render their own in-page header skip the shared PageHeader so
 * it never doubles up. Empty for now — add a route segment here once a
 * feature grows a bespoke header of its own.
 */
const HAS_OWN_HEADER = new Set<string>([]);

export function AppShell({ children }: AppShellProps) {
  const location = useLocation();

  // Derived from the URL, not local state — AppSidebar navigates via real
  // <Link>s, so nothing ever calls a setter to keep local state in sync.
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
      <Layout className="app-shell">
        <AppSidebar activeSection={activeSection} />
        <InnerSidebarRailToggle />

        <InnerSidebar label={sectionLabel}>
          <InnerSidebarContent activeSection={activeSection} />
        </InnerSidebar>

        <Layout className="app-shell__main">
          <AppHeader onMenuClick={() => setMobileNavOpen(true)} />
          <Content className="app-shell__content">
            {showPageHeader ? (
              <PageHeader
                crumbs={["Home", sectionLabel, pageLabel]}
                actions={<PageHeaderActions segment={segment} />}
              />
            ) : null}
            {children}
          </Content>
        </Layout>
      </Layout>
    </InnerSidebarProvider>
  );
}
