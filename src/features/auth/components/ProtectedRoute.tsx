import type { ReactNode } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { ForbiddenPage } from "@/shared/components/errors";
import { can, useSessionStore } from "@/shared/auth/session";

interface ProtectedRouteProps {
  readonly permission?: string;
  readonly children?: ReactNode;
}

export function ProtectedRoute({ permission, children }: ProtectedRouteProps) {
  const location = useLocation();
  const isSignedIn = useSessionStore((s) => s.session !== null);
  const isAllowed = useSessionStore((s) => can(s.session, permission));

  if (!isSignedIn) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (!isAllowed) return <ForbiddenPage />;

  return children ?? <Outlet />;
}
