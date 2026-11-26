import { Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { AppShell } from "@/shared/components/layout/AppShell";
import { TopProgressBar } from "@/shared/components/feedback/TopProgressBar";
import { Providers } from "./providers";
import { OverviewPage } from "@/features/dashboard/pages/OverviewPage";

function PageLoader() {
  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      Loading…
    </div>
  );
}

export function App() {
  return (
    <Providers>
      <TopProgressBar />
      <Suspense fallback={<PageLoader />}>
        <AppShell>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<OverviewPage />} />
            <Route
              path="/workspace/*"
              element={<div>Workspace placeholder</div>}
            />
            <Route path="/settings" element={<div>Settings placeholder</div>} />
          </Routes>
        </AppShell>
      </Suspense>
    </Providers>
  );
}
