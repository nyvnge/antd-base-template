import { Button, Progress } from "antd";
import {
  Frame,
  FrameDescription,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from "@/shared/components/ui/Frame";
import { RECENT_ACTIVITY, TONE_VAR } from "../data";

export function PerformanceCard() {
  return (
    <Frame className="performance-card">
      <FramePanel>
        <FrameHeader>
          <FrameTitle>This Quarter</FrameTitle>
          <FrameDescription>Pipeline health at a glance</FrameDescription>
        </FrameHeader>

        <div className="performance-card__stats">
          <div className="performance-card__stat">
            <span className="performance-card__stat-value">$186K</span>
            <span className="performance-card__stat-label">Closed Won</span>
          </div>
          <div className="performance-card__stat">
            <span className="performance-card__stat-value">24.2%</span>
            <span className="performance-card__stat-label">Win Rate</span>
          </div>
          <div className="performance-card__stat">
            <span className="performance-card__stat-value">39d</span>
            <span className="performance-card__stat-label">Avg Cycle</span>
          </div>
        </div>

        <div className="performance-card__progress">
          <div className="performance-card__progress-row">
            <span>Quarterly Target</span>
            <span>76%</span>
          </div>
          <Progress
            percent={76}
            showInfo={false}
            strokeColor="var(--ant-color-primary)"
          />
        </div>

        <div className="performance-card__activity">
          <span className="performance-card__activity-title">
            Recent Activity
          </span>
          <ul>
            {RECENT_ACTIVITY.map((item) => (
              <li key={item.id} className="performance-card__activity-row">
                <span
                  className="performance-card__activity-dot"
                  style={{ background: TONE_VAR[item.tone] }}
                />
                <span className="performance-card__activity-text">
                  {item.title}
                </span>
                <span className="performance-card__activity-time">
                  {item.time}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <FrameFooter>
          <Button block>Schedule Review</Button>
          <Button type="primary" block>
            Full Report
          </Button>
        </FrameFooter>
      </FramePanel>
    </Frame>
  );
}
