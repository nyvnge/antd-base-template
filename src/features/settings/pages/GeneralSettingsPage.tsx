import { Empty } from "antd";
import {
  Frame,
  FrameDescription,
  FrameHeaderRow,
  FramePanel,
  FrameTitle,
} from "@/shared/components/ui/Frame";

export function GeneralSettingsPage() {
  return (
    <Frame>
      <FramePanel>
        <FrameHeaderRow>
          <FrameTitle>General</FrameTitle>
          <FrameDescription>Workspace-wide settings.</FrameDescription>
        </FrameHeaderRow>
        <Empty description="No settings yet" />
      </FramePanel>
    </Frame>
  );
}
