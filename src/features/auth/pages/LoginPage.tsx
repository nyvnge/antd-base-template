import { useState } from "react";
import { Alert, Button, Form, Input } from "antd";
import {
  Navigate,
  useLocation,
  useNavigate,
  type Location,
} from "react-router-dom";
import { config, HOME_PATH } from "@/app/config";
import { useSessionStore } from "@/shared/auth/session";
import { startTopProgress } from "@/shared/components/feedback/TopProgressBar";
import { Logo } from "@/shared/components/layout/Logo";
import { useDocumentTitle } from "@/shared/hooks/useDocumentTitle";
import { authService, type SignInCredentials } from "../services/auth.service";
import "./login.css";

interface LoginLocationState {
  readonly from?: Location;
}

export function LoginPage() {
  useDocumentTitle("Sign in");
  const navigate = useNavigate();
  const location = useLocation();
  const isSignedIn = useSessionStore((s) => s.session !== null);
  const setSession = useSessionStore((s) => s.setSession);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const from = (location.state as LoginLocationState | null)?.from;
  const destination = from ? `${from.pathname}${from.search}` : HOME_PATH;

  if (isSignedIn) return <Navigate to={destination} replace />;

  async function handleFinish(values: SignInCredentials) {
    setSubmitting(true);
    setError(null);
    try {
      const session = await authService.signIn(values);
      setSession(session);
      startTopProgress();
      navigate(destination, { replace: true });
    } catch {
      setError(
        "We couldn't sign you in. Check your email and password and try again.",
      );
      setSubmitting(false);
    }
  }

  return (
    <main className="login">
      <div className="login__card">
        <div className="login__brand">
          <Logo />
          <span className="login__app-name">{config.appName}</span>
        </div>

        <div className="login__heading">
          <h1 className="login__title">Sign in</h1>
          <p className="login__subtitle">
            Welcome back. Enter your details to continue.
          </p>
        </div>

        {config.useMockApi ? (
          <Alert
            type="info"
            showIcon
            title="No backend connected. Any email and password will sign you in."
          />
        ) : null}

        {error ? <Alert type="error" showIcon title={error} /> : null}

        <Form<SignInCredentials>
          layout="vertical"
          requiredMark={false}
          onFinish={handleFinish}
          disabled={submitting}
        >
          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: "Enter your email" },
              {
                type: "email",
                message: "That doesn't look like an email address",
              },
            ]}
          >
            <Input
              autoComplete="email"
              autoFocus
              placeholder="you@company.com"
            />
          </Form.Item>
          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: "Enter your password" }]}
          >
            <Input.Password autoComplete="current-password" />
          </Form.Item>
          <Button type="primary" htmlType="submit" block loading={submitting}>
            Sign in
          </Button>
        </Form>
      </div>
    </main>
  );
}
