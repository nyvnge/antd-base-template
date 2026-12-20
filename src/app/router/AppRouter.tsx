import { Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { fullscreenRoutes, appRoutes } from "@/app/routes";
import { HOME_PATH } from "@/app/config";
import { LoginPage, ProtectedRoute } from "@/features/auth";
import {
  NotFoundPage,
  ServiceUnavailablePage,
} from "@/shared/components/errors";
import { ErrorBoundary } from "@/shared/components/feedback/ErrorBoundary";
import { AppShell } from "@/shared/components/layout/AppShell";
import { useServiceStatusStore } from "@/shared/stores/useServiceStatusStore";
import { renderRoutes } from "./renderRoutes";
import { PageLoader } from "@/shared/components/feedback/PageLoader";

export function AppRouter() {
  const isDown = useServiceStatusStore((s) => s.isDown);

  if (isDown) return <ServiceUnavailablePage />;

  return (
    <ErrorBoundary fullscreen>
      <Suspense fallback={<PageLoader fullscreen />}>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route element={<ProtectedRoute />}>
            {renderRoutes(fullscreenRoutes)}
            <Route path="/" element={<AppShell />}>
              <Route index element={<Navigate to={HOME_PATH} replace />} />
              {renderRoutes(appRoutes)}
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Route>
        </Routes>
      </Suspense>
    </ErrorBoundary>
  );
}
