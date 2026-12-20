import { PiArrowDownRight, PiArrowUpRight } from "react-icons/pi";
import { Frame, FramePanel } from "@/shared/components/ui/Frame";
import { cx } from "@/shared/lib/cx";
import { Sparkline } from "./Sparkline";
import { METRICS, type MetricSentiment } from "../data";

const SENTIMENT_COLOR: Record<MetricSentiment, string> = {
  positive: "var(--ant-color-success)",
  negative: "var(--ant-color-error)",
  neutral: "var(--ant-color-text-secondary)",
};

export function MetricGrid() {
  return (
    <div className="metric-grid">
      {METRICS.map((metric) => (
        <Frame key={metric.id} spacing="sm" className="metric-card">
          <FramePanel className="metric-card__body">
            <div className="metric-card__head">
              <span className="metric-card__title">{metric.title}</span>
              <span className="metric-card__icon" aria-hidden="true">
                {metric.icon}
              </span>
            </div>

            <div className="metric-card__main">
              <span className="metric-card__value">{metric.value}</span>
              <span className="metric-card__spark">
                <Sparkline
                  data={metric.sparkline}
                  accent={SENTIMENT_COLOR[metric.sentiment]}
                />
              </span>
            </div>

            <div className="metric-card__foot">
              <span
                className={cx("metric-card__delta", `is-${metric.sentiment}`)}
              >
                {metric.trend === "up" ? (
                  <PiArrowUpRight aria-hidden="true" />
                ) : (
                  <PiArrowDownRight aria-hidden="true" />
                )}
                {metric.delta}
              </span>
              <span className="metric-card__detail">{metric.detail}</span>
            </div>
          </FramePanel>
        </Frame>
      ))}
    </div>
  );
}
