import { useMemo, useState } from "react";
import { Segmented } from "antd";
import { Cell, Pie, PieChart } from "recharts";
import { PiTrendDown, PiTrendUp } from "react-icons/pi";
import {
  Frame,
  FrameDescription,
  FrameHeaderRow,
  FramePanel,
  FrameTitle,
} from "@/shared/components/ui/Frame";
import { cx } from "@/shared/lib/cx";
import {
  PLATFORM_TRAFFIC,
  TRAFFIC_PERIOD_LABEL,
  TRAFFIC_PERIODS,
  type TrafficPeriod,
} from "../traffic-data";
import "./capacity-donut.css";

const numberFormat = new Intl.NumberFormat("en-US");

function formatDelta(delta: number) {
  return `${delta > 0 ? "+" : ""}${delta.toFixed(1)}%`;
}

function Trend({ delta }: { readonly delta: number }) {
  const up = delta >= 0;
  return (
    <span className={cx("traffic-card__trend", up ? "is-up" : "is-down")}>
      {up ? (
        <PiTrendUp aria-hidden="true" />
      ) : (
        <PiTrendDown aria-hidden="true" />
      )}
      {formatDelta(delta)}
    </span>
  );
}

export function CapacityDonut() {
  const [period, setPeriod] = useState<TrafficPeriod>("7d");
  const [activeKey, setActiveKey] = useState<string | null>(null);

  const summary = useMemo(() => {
    const slices = PLATFORM_TRAFFIC[period];
    const total = slices.reduce((sum, s) => sum + s.sessions, 0);
    const previousTotal = slices.reduce(
      (sum, s) => sum + s.sessions / (1 + s.delta / 100),
      0,
    );
    const rows = slices.map((s) => ({
      ...s,
      share: (s.sessions / total) * 100,
    }));

    return {
      total,
      totalDelta: (total / previousTotal - 1) * 100,
      rows,
      leader: rows.reduce((best, r) => (r.sessions > best.sessions ? r : best)),
      fastest: rows.reduce((best, r) => (r.delta > best.delta ? r : best)),
    };
  }, [period]);

  // The donut centre shows the hovered platform, or the leader when idle.
  const focused =
    summary.rows.find((row) => row.key === activeKey) ?? summary.leader;

  const isDimmed = (key: string) => activeKey !== null && activeKey !== key;

  return (
    <Frame className="traffic-card">
      <FramePanel>
        <FrameHeaderRow
          extra={
            <Segmented<TrafficPeriod>
              size="small"
              options={TRAFFIC_PERIODS}
              value={period}
              onChange={(value) => {
                setPeriod(value);
                setActiveKey(null);
              }}
            />
          }
        >
          <FrameTitle>Traffic by Platform</FrameTitle>
          <FrameDescription>
            Share of sessions, {TRAFFIC_PERIOD_LABEL[period]}
          </FrameDescription>
        </FrameHeaderRow>

        <div className="traffic-card__overview">
          <div className="traffic-card__chart">
            <PieChart width={148} height={148}>
              <Pie
                data={summary.rows}
                dataKey="sessions"
                nameKey="name"
                innerRadius={52}
                outerRadius={70}
                paddingAngle={2}
                cornerRadius={4}
                stroke="var(--ant-color-bg-container)"
                strokeWidth={2}
                isAnimationActive={false}
                onMouseEnter={(_, index) =>
                  setActiveKey(summary.rows[index]?.key ?? null)
                }
                onMouseLeave={() => setActiveKey(null)}
              >
                {summary.rows.map((row) => (
                  <Cell
                    key={row.key}
                    fill={row.color}
                    fillOpacity={isDimmed(row.key) ? 0.25 : 1}
                    className="traffic-card__slice"
                  />
                ))}
              </Pie>
            </PieChart>

            <div className="traffic-card__center" aria-live="polite">
              <span className="traffic-card__center-value">
                {Math.round(focused.share)}%
              </span>
              <span className="traffic-card__center-label">{focused.name}</span>
            </div>
          </div>

          <dl className="traffic-card__stats">
            <div className="traffic-card__stat">
              <dt>Total sessions</dt>
              <dd>
                <span className="traffic-card__stat-value">
                  {numberFormat.format(summary.total)}
                </span>
                <Trend delta={summary.totalDelta} />
              </dd>
            </div>
            <div className="traffic-card__stat">
              <dt>Fastest growing</dt>
              <dd>
                <span className="traffic-card__stat-value">
                  {summary.fastest.name}
                </span>
                <Trend delta={summary.fastest.delta} />
              </dd>
            </div>
          </dl>
        </div>

        <ul className="traffic-card__breakdown">
          {summary.rows.map((row) => (
            <li
              key={row.key}
              tabIndex={0}
              className={cx(
                "traffic-card__row",
                isDimmed(row.key) && "is-dimmed",
              )}
              onMouseEnter={() => setActiveKey(row.key)}
              onMouseLeave={() => setActiveKey(null)}
              onFocus={() => setActiveKey(row.key)}
              onBlur={() => setActiveKey(null)}
            >
              <span className="traffic-card__row-name">
                <span
                  className="traffic-card__dot"
                  style={{ background: row.color }}
                />
                {row.name}
              </span>
              <span className="traffic-card__row-sessions">
                {numberFormat.format(row.sessions)}
              </span>
              <span className="traffic-card__row-share">
                {Math.round(row.share)}%
              </span>
              <Trend delta={row.delta} />
              <span className="traffic-card__bar" aria-hidden="true">
                <span
                  className="traffic-card__bar-fill"
                  style={{ width: `${row.share}%`, background: row.color }}
                />
              </span>
            </li>
          ))}
        </ul>
      </FramePanel>
    </Frame>
  );
}
