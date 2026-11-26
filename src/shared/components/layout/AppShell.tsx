import { useState, type ReactNode } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Layout } from "antd";
import { AppHeader } from "./AppHeader";
import { AppSidebar } from "./AppSidebar";
import { InnerSidebar } from "./InnerSidebar";
import { InnerSidebarContent } from "./InnerSidebarContent";
import { InnerSidebarProvider } from "./InnerSidebarProvider";
import { InnerSidebarRailToggle } from "./InnerSidebarRailToggle";
import { pageLabelFromPathname, sectionFromPathname } from "./route-helpers";
import "./layout.css";

const { Content } = Layout;

interface AppShellProps {
  readonly children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState(() =>
    sectionFromPathname(location.pathname),
  );

  const handleSectionChange = (id: string) => {
    setActiveSection(id);
    navigate(`/${id}`);
  };

  return (
    <InnerSidebarProvider>
      <Layout className="app-shell">
        <AppSidebar
          activeSection={activeSection}
          onSectionChange={handleSectionChange}
        />
        <InnerSidebarRailToggle />

        <InnerSidebar label={activeSection}>
          <InnerSidebarContent activeSection={activeSection} />
        </InnerSidebar>

        <Layout className="app-shell__main">
          <AppHeader
            activeSection={activeSection}
            pageLabel={pageLabelFromPathname(location.pathname)}
          />
          <Content className="app-shell__content">{children}</Content>
        </Layout>
      </Layout>
    </InnerSidebarProvider>
  );
}
