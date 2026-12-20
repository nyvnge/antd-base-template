import { Button, Empty } from "antd";
import { Link } from "react-router-dom";
import { PiPlus } from "react-icons/pi";
import {
  Frame,
  FrameDescription,
  FrameHeaderRow,
  FramePanel,
  FrameTitle,
} from "@/shared/components/ui/Frame";

export function ExampleListPage() {
  return (
    <Frame>
      <FramePanel>
        <FrameHeaderRow
          extra={
            <Link to="/workspace/example/new">
              <Button type="primary" icon={<PiPlus />}>
                Create new
              </Button>
            </Link>
          }
        >
          <FrameTitle>Example records</FrameTitle>
          <FrameDescription>
            A starting point for a module's list page.
          </FrameDescription>
        </FrameHeaderRow>
        <Empty description="No records yet" />
      </FramePanel>
    </Frame>
  );
}
