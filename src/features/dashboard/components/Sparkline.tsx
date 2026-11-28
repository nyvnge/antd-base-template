import { Bar, BarChart, ResponsiveContainer } from "recharts";

interface SparklineProps {
  readonly data: readonly number[];
  readonly color: string;
}

export function Sparkline({ data, color }: SparklineProps) {
  const chartData = data.map((value, index) => ({ index, value }));

  return (
    <ResponsiveContainer width={48} height={32}>
      <BarChart data={chartData} barCategoryGap={2}>
        <Bar
          dataKey="value"
          radius={[2, 2, 2, 2]}
          fill={color}
          isAnimationActive={false}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}
