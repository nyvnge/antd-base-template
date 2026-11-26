import { useState } from "react";
import { App, Button, Dropdown, type MenuProps } from "antd";
import {
  PiCalendarBlankFill,
  PiCaretDownFill,
  PiCheckFill,
  PiDownloadSimpleFill,
  PiUploadSimpleFill,
} from "react-icons/pi";
import "./page-header-actions.css";

const PERIOD_RANGES = [
  "Last 7 days",
  "Last 14 days",
  "Last 30 days",
  "This month",
  "This quarter",
];

function PeriodButton({
  label,
  short,
  description,
}: {
  label: string;
  short: string;
  description: string;
}) {
  const { message } = App.useApp();
  const [selected, setSelected] = useState({ label, short });
  const options = PERIOD_RANGES.includes(label)
    ? PERIOD_RANGES
    : [label, ...PERIOD_RANGES];

  const items: MenuProps["items"] = options.map((option) => ({
    key: option,
    label: (
      <span className="page-header-actions__option">
        {option}
        {selected.label === option ? (
          <PiCheckFill
            className="page-header-actions__check"
            aria-hidden="true"
          />
        ) : null}
      </span>
    ),
  }));

  const handleClick: MenuProps["onClick"] = ({ key }) => {
    setSelected({ label: key, short: key });
    message.info(key === label ? description : `Showing ${key}.`);
  };

  return (
    <Dropdown menu={{ items, onClick: handleClick }} trigger={["click"]}>
      <Button size="small" className="page-header-actions__period">
        <PiCalendarBlankFill aria-hidden="true" />
        <span className="page-header-actions__label-full">
          {selected.label}
        </span>
        <span className="page-header-actions__label-short">
          {selected.short}
        </span>
        <PiCaretDownFill
          className="page-header-actions__chevron"
          aria-hidden="true"
        />
      </Button>
    </Dropdown>
  );
}

function ExportButton({
  description,
  tone = "default",
}: {
  description: string;
  tone?: "default" | "primary";
}) {
  const { message } = App.useApp();
  return (
    <Button
      size="small"
      type={tone === "primary" ? "primary" : "default"}
      onClick={() => message.success(description)}
    >
      <PiDownloadSimpleFill aria-hidden="true" />
      Export
    </Button>
  );
}

function ImportButton({ description }: { description: string }) {
  const { message } = App.useApp();
  return (
    <Button size="small" onClick={() => message.info(description)}>
      <PiUploadSimpleFill aria-hidden="true" />
      Import
    </Button>
  );
}

export function PageHeaderActions({ segment }: { segment: string }) {
  switch (segment) {
    case "/dashboard":
      return (
        <>
          <PeriodButton
            label="Last 30 days"
            short="30 days"
            description="Showing the last 30 days."
          />
          <ExportButton description="Dashboard export is prepared." />
        </>
      );

    case "/workspace":
      return (
        <>
          <ImportButton description="Upload a CSV to add or update rows." />
          <ExportButton description="Export is prepared." />
        </>
      );

    case "/settings":
      return null;

    default:
      return null;
  }
}
