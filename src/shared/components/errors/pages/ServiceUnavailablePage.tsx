import { Button } from "antd";
import { ErrorState } from "@/shared/components/feedback/ErrorState";
import { useDocumentTitle } from "@/shared/hooks/useDocumentTitle";
import { useServiceStatusStore } from "@/shared/stores/useServiceStatusStore";

export function ServiceUnavailablePage() {
  useDocumentTitle("Service unavailable");
  const markUp = useServiceStatusStore((s) => s.markUp);

  return (
    <ErrorState
      fullscreen
      code="503"
      title="We can't reach the server"
      description="The service isn't responding right now. Your work in progress hasn't been sent. Try again in a moment."
      actions={
        <Button type="primary" onClick={markUp}>
          Try again
        </Button>
      }
    />
  );
}
