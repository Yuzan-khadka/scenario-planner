import React from "react";
import { COLOR_ACTIVE, COLOR_ARCHIVED, COLOR_DRAFT } from "@/utils/constants";
import { RiCalendarLine } from "@remixicon/react";
import type { Scenario } from "@/types/scenario";
import ScenarioEditDeleteBtn from "./ScenarioEditDeleteBtn";

export default function ScenarioCardContent({
  scenario,
}: {
  scenario: Scenario;
}) {
  function getStatusBgColor(status: string) {
    switch (status) {
      case "active":
        return COLOR_ACTIVE;
      case "draft":
        return COLOR_DRAFT;
      case "archived":
        return COLOR_ARCHIVED;
      default:
        return COLOR_ACTIVE;
    }
  }

  const statusBgColor = getStatusBgColor(scenario.status);

  return (
    <div className="flex items-center gap-3">
      <div className="flex-1">
        <div className="flex justify-between items-center">
          {/* scenario name */}
          <h4 className="text-base font-semibold">
            <span
              style={{ "--status-color": statusBgColor } as React.CSSProperties}
              className={`inline-block rounded-full h-3 w-3 bg-(--status-color) mr-4`}
            ></span>
            <span>{scenario.name}</span>
          </h4>
          {/* scenario status */}
          <h6
            style={{ "--status-color": statusBgColor } as React.CSSProperties}
            className={`border border-(--status-color) bg-(--status-color)/40 rounded-md text-xs px-1 w-16 text-center `}
          >
            {scenario.status.charAt(0).toUpperCase() + scenario.status.slice(1)}
          </h6>
        </div>
          {/* scenario description */}
        <p className="text-sm text-gray-400 mt-1">{scenario.description}</p>

          {/* scenario updatedAt */}
        <p className="text-sm text-gray-400 mt-1">
          {" "}
          <span>
            {" "}
            <RiCalendarLine className="inline-block mr-2" size={18} />{" "}
          </span>
          <span>{scenario.updatedAt}</span>
        </p>
      </div>

      <ScenarioEditDeleteBtn scenario={scenario} />
    </div>
  );
}
