import { Avatar, Progress, Table, Tag, type TableProps } from "antd";
import {
  Frame,
  FrameDescription,
  FrameHeader,
  FrameHeaderRow,
  FramePanel,
  FrameTitle,
} from "@/shared/components/ui/Frame";
import { STATUS_TAG_COLOR, TEAM_ROWS, type TeamMemberRow } from "../data";

function initials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("");
}

const columns: TableProps<TeamMemberRow>["columns"] = [
  {
    title: "Member",
    dataIndex: "name",
    render: (_, row) => (
      <div className="team-table__member">
        <Avatar size={32}>{initials(row.name)}</Avatar>
        <div className="team-table__member-labels">
          <span className="team-table__member-name">{row.name}</span>
          <span className="team-table__member-role">{row.role}</span>
        </div>
      </div>
    ),
  },
  {
    title: "Coverage",
    dataIndex: "coverage",
    render: (value: number) => (
      <div className="team-table__coverage">
        <Progress percent={value} size="small" showInfo={false} />
        <span>{value}%</span>
      </div>
    ),
  },
  {
    title: "Avg Response",
    dataIndex: "responseHours",
    render: (value: number) => `${value}h`,
    responsive: ["md"],
  },
  {
    title: "Open Items",
    dataIndex: "openItems",
    responsive: ["md"],
  },
  {
    title: "Status",
    dataIndex: "status",
    render: (status: TeamMemberRow["status"]) => (
      <Tag color={STATUS_TAG_COLOR[status]}>{status}</Tag>
    ),
  },
];

export function TeamTable() {
  return (
    <Frame dense spacing="sm">
      <FramePanel>
        <FrameHeaderRow
          extra={<Tag color="processing">{TEAM_ROWS.length} reps</Tag>}
        >
          <FrameTitle>Team Performance</FrameTitle>
          <FrameDescription>
            Coverage and open work by teammate
          </FrameDescription>
        </FrameHeaderRow>

        <div className="team-table__frame">
          <Table<TeamMemberRow>
            rowKey="id"
            columns={columns}
            dataSource={[...TEAM_ROWS]}
            pagination={false}
            size="small"
            scroll={{ x: "max-content" }}
            bordered
          />
        </div>
      </FramePanel>
    </Frame>
  );
}
