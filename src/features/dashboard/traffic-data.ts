export type TrafficPeriod = "7d" | "30d";

export interface PlatformTraffic {
  readonly key: string;
  readonly name: string;
  readonly sessions: number;
  readonly delta: number;
  readonly color: string;
}

export const TRAFFIC_PERIODS: { label: string; value: TrafficPeriod }[] = [
  { label: "7D", value: "7d" },
  { label: "30D", value: "30d" },
];

export const TRAFFIC_PERIOD_LABEL: Record<TrafficPeriod, string> = {
  "7d": "last 7 days",
  "30d": "last 30 days",
};

export const PLATFORM_TRAFFIC: Record<
  TrafficPeriod,
  readonly PlatformTraffic[]
> = {
  "7d": [
    {
      key: "web",
      name: "Web",
      sessions: 5990,
      delta: 6.4,
      color: "var(--chart-1)",
    },
    {
      key: "mobile",
      name: "Mobile",
      sessions: 3870,
      delta: 11.2,
      color: "var(--chart-2)",
    },
    {
      key: "api",
      name: "API",
      sessions: 2620,
      delta: -3.1,
      color: "var(--chart-3)",
    },
  ],
  "30d": [
    {
      key: "web",
      name: "Web",
      sessions: 24800,
      delta: 4.1,
      color: "var(--chart-1)",
    },
    {
      key: "mobile",
      name: "Mobile",
      sessions: 16300,
      delta: 9.8,
      color: "var(--chart-2)",
    },
    {
      key: "api",
      name: "API",
      sessions: 9900,
      delta: 1.6,
      color: "var(--chart-3)",
    },
  ],
};
