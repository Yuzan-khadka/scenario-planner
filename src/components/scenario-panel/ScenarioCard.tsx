import type { Scenario } from "@/types/scenario";
import { COLOR_ACTIVE, COLOR_ARCHIVED, COLOR_DRAFT } from "@/utils/constants";
import { RiArrowRightSLine, RiCalendarLine } from "@remixicon/react";

export default function ScenarioCard({ scenario }: { scenario: Scenario }) {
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
    <li
      tabIndex={0}
      onClick={(e) => {
        e.currentTarget.focus();
      }}
      className="bg-secondary rounded-lg px-4 py-3 mb-1 mt-2 mx-1 focus:border-blue-500 focus:ring-2 focus:ring-blue-600"
    >
      <div className="flex items-center gap-3">
        <div className="flex-1">
          <div className="flex justify-between items-center">
            <h4 className="text-base font-semibold">
              <span
                style={
                  { "--status-color": statusBgColor } as React.CSSProperties
                }
                className={`inline-block rounded-full h-3 w-3 bg-(--status-color) mr-4`}
              ></span>
              <span>{scenario.name}</span>
            </h4>
            <h6
              style={{ "--status-color": statusBgColor } as React.CSSProperties}
              className={`border border-(--status-color) bg-(--status-color)/40 rounded-md text-xs px-1 w-16 text-center `}
            >
              {scenario.status.charAt(0).toUpperCase() +
                scenario.status.slice(1)}
            </h6>
          </div>
          <p className="text-sm text-gray-400 mt-1">{scenario.description}</p>

          <p className="text-sm text-gray-400 mt-1">
            {" "}
            <span>
              {" "}
              <RiCalendarLine className="inline-block mr-2" size={18} />{" "}
            </span>
            <span>{scenario.updatedAt}</span>
          </p>
        </div>

        <RiArrowRightSLine size={20} />
      </div>
    </li>
  );
}
