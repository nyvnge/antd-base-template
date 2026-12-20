import type { ReactNode } from "react";
import { PiCurrencyDollar, PiPulse, PiTicket, PiUsers } from "react-icons/pi";

export type Tone = "success" | "info" | "warning" | "destructive";

export const TONE_VAR: Record<Tone, string> = {
  success: "var(--ant-color-success)",
  info: "var(--ant-color-info)",
  warning: "var(--ant-color-warning)",
  destructive: "var(--ant-color-error)",
};

export const TONE_TAG_COLOR: Record<Tone, string> = {
  success: "success",
  info: "processing",
  warning: "warning",
  destructive: "error",
};

export type MetricTrend = "up" | "down";

export type MetricSentiment = "positive" | "negative" | "neutral";

export interface MetricCard {
  readonly id: string;
  readonly title: string;
  readonly value: string;
  readonly delta: string;
  readonly detail: string;
  readonly trend: MetricTrend;
  readonly sentiment: MetricSentiment;
  readonly icon: ReactNode;
  readonly sparkline: readonly number[];
}

export const METRICS: readonly MetricCard[] = [
  {
    id: "revenue",
    title: "Monthly Revenue",
    value: "$48.2K",
    delta: "+12.4%",
    detail: "vs last month",
    trend: "up",
    sentiment: "positive",
    icon: <PiCurrencyDollar />,
    sparkline: [4, 6, 5, 8, 7, 9, 11, 10, 13],
  },
  {
    id: "users",
    title: "Active Users",
    value: "2,348",
    delta: "+4.1%",
    detail: "vs previous 30 days",
    trend: "up",
    sentiment: "positive",
    icon: <PiUsers />,
    sparkline: [8, 7, 9, 9, 10, 9, 11, 12, 12],
  },
  {
    id: "tickets",
    title: "Open Tickets",
    value: "17",
    delta: "+3",
    detail: "opened today",
    trend: "up",
    sentiment: "negative",
    icon: <PiTicket />,
    sparkline: [5, 4, 6, 7, 6, 8, 9, 7, 9],
  },
  {
    id: "uptime",
    title: "System Uptime",
    value: "99.96%",
    delta: "-0.02%",
    detail: "vs previous 90 days",
    trend: "down",
    sentiment: "negative",
    icon: <PiPulse />,
    sparkline: [12, 12, 11, 12, 12, 10, 12, 12, 11],
  },
];

export interface TeamMemberRow {
  readonly id: string;
  readonly name: string;
  readonly role: string;
  readonly coverage: number;
  readonly responseHours: number;
  readonly openItems: number;
  readonly status: "On Track" | "At Risk" | "Behind";
}

export const STATUS_TAG_COLOR: Record<TeamMemberRow["status"], string> = {
  "On Track": "success",
  "At Risk": "warning",
  Behind: "error",
};

export const TEAM_ROWS: readonly TeamMemberRow[] = [
  {
    id: "1",
    name: "Amara Chen",
    role: "Platform Lead",
    coverage: 92,
    responseHours: 1.2,
    openItems: 4,
    status: "On Track",
  },
  {
    id: "2",
    name: "David Otieno",
    role: "Backend Engineer",
    coverage: 78,
    responseHours: 2.6,
    openItems: 7,
    status: "On Track",
  },
  {
    id: "3",
    name: "Priya Nair",
    role: "QA Engineer",
    coverage: 61,
    responseHours: 4.8,
    openItems: 11,
    status: "At Risk",
  },
  {
    id: "4",
    name: "Samuel Kiptoo",
    role: "Support Engineer",
    coverage: 44,
    responseHours: 7.3,
    openItems: 15,
    status: "Behind",
  },
];

export interface ActivityItem {
  readonly id: string;
  readonly title: string;
  readonly time: string;
  readonly tone: Tone;
}

export const RECENT_ACTIVITY: readonly ActivityItem[] = [
  {
    id: "a1",
    title: "Deployment to production completed",
    time: "4 min ago",
    tone: "success",
  },
  {
    id: "a2",
    title: "3 new support tickets assigned",
    time: "22 min ago",
    tone: "info",
  },
  {
    id: "a3",
    title: "API error rate briefly spiked",
    time: "1 hr ago",
    tone: "warning",
  },
];

export interface DonutSlice {
  readonly key: string;
  readonly name: string;
  readonly value: number;
  readonly color: string;
}

export const DONUT_DATA: readonly DonutSlice[] = [
  { key: "web", name: "Web", value: 48, color: "var(--ant-color-primary)" },
  { key: "mobile", name: "Mobile", value: 31, color: "var(--ant-color-info)" },
  { key: "api", name: "API", value: 21, color: "var(--ant-color-warning)" },
];
