import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import {
  Frame,
  FrameDescription,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from "@/shared/components/ui/Frame";
import { DONUT_DATA } from "../data";

export function CapacityDonut() {
  const total = DONUT_DATA.reduce((sum, slice) => sum + slice.value, 0);

  return (
    <Frame className="capacity-donut">
      <FramePanel>
        <FrameHeader>
          <FrameTitle>Traffic by Platform</FrameTitle>
          <FrameDescription>Share of sessions this week</FrameDescription>
        </FrameHeader>

        <div className="donut-layout">
          <div className="donut-chart">
            <ResponsiveContainer width={140} height={140}>
              <PieChart>
                <Pie
                  data={DONUT_DATA}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={48}
                  outerRadius={64}
                  paddingAngle={2}
                  cornerRadius={4}
                  stroke="var(--ant-color-bg-container)"
                  strokeWidth={2}
                  isAnimationActive={false}
                >
                  {DONUT_DATA.map((slice) => (
                    <Cell key={slice.key} fill={slice.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value, name) => [`${value}%`, String(name)]}
                  contentStyle={{
                    background: "var(--ant-color-bg-container)",
                    border: "1px solid var(--ant-color-border)",
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="donut-chart__center">
              <span className="donut-chart__center-label">Sessions</span>
              <span className="donut-chart__center-value">{total}%</span>
            </div>
          </div>

          <ul className="donut-legend">
            {DONUT_DATA.map((slice) => (
              <li key={slice.key} className="donut-legend__row">
                <span
                  className="donut-legend__dot"
                  style={{ background: slice.color }}
                />
                <span className="donut-legend__name">{slice.name}</span>
                <span className="donut-legend__value">{slice.value}%</span>
              </li>
            ))}
          </ul>
        </div>
      </FramePanel>
    </Frame>
  );
}
