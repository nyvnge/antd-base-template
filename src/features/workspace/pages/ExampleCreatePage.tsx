import { Empty } from 'antd';
import {
  Frame,
  FrameDescription,
  FrameHeaderRow,
  FramePanel,
  FrameTitle,
} from '@/shared/components/ui/Frame';

export function ExampleCreatePage() {
  return (
    <Frame>
      <FramePanel>
        <FrameHeaderRow>
          <FrameTitle>New record</FrameTitle>
          <FrameDescription>A starting point for a module's create form.</FrameDescription>
        </FrameHeaderRow>
        <Empty description="Form goes here" />
      </FramePanel>
    </Frame>
  );
}