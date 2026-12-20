import { Component, type ErrorInfo, type ReactNode } from "react";
import { Button } from "antd";
import { ErrorState } from "./ErrorState";

interface ErrorBoundaryProps {
  readonly children: ReactNode;
  readonly fullscreen?: boolean;
}

interface ErrorBoundaryState {
  readonly error: Error | null;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // Hook point for an error reporter (Sentry, etc.) once one exists.
    console.error(error, info.componentStack);
  }

  private reset = () => this.setState({ error: null });

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;

    return (
      <ErrorState
        code="Error"
        title="Something went wrong"
        description="This page hit an unexpected problem. Try again, and if it keeps happening, reload the app."
        detail={import.meta.env.DEV ? error.message : undefined}
        fullscreen={this.props.fullscreen}
        actions={
          <>
            <Button onClick={() => window.location.reload()}>Reload app</Button>
            <Button type="primary" onClick={this.reset}>
              Try again
            </Button>
          </>
        }
      />
    );
  }
}
