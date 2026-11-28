import { Tag } from "antd";
import { Frame, FramePanel } from "@/shared/components/ui/Frame";
import { Sparkline } from "./Sparkline";
import { METRICS, TONE_TAG_COLOR, TONE_VAR } from "../data";

export function MetricGrid() {
  return (
    <div className="metric-grid">
      {METRICS.map((metric) => (
        <Frame key={metric.id} spacing="sm">
          <FramePanel className="metric-card__body">
            <div className="metric-card__top">
              <div className="metric-card__identity">
                <span
                  className="metric-card__icon"
                  style={{ color: TONE_VAR[metric.tone] }}
                >
                  {metric.icon}
                </span>
                <div className="metric-card__labels">
                  <span className="metric-card__title">{metric.title}</span>
                  <span className="metric-card__detail">{metric.detail}</span>
                </div>
              </div>
              <Tag color={TONE_TAG_COLOR[metric.tone]}>{metric.delta}</Tag>
            </div>

            <div className="metric-card__bottom">
              <span className="metric-card__value">{metric.value}</span>
              <Sparkline
                data={metric.sparkline}
                color={TONE_VAR[metric.tone]}
              />
            </div>
          </FramePanel>
        </Frame>
      ))}
    </div>
  );
}
