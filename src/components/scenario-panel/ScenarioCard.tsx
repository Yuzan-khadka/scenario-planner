import type { Scenario } from "@/types/scenario";
import { RiArrowRightSLine, RiCalendarLine } from "@remixicon/react";

export default function ScenarioCard({ scenario }: { scenario: Scenario }) {
  return (
    <li tabIndex={0} 
    onClick={(e) => {
        e.currentTarget.focus();
      }}
    className="bg-secondary rounded-lg px-4 py-3 mb-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-600">
      <div className="flex items-center gap-3">
        <div className="flex-1">
          <div className="flex justify-between items-center">
            <h4 className="text-base font-semibold">
              <span className="inline-block rounded-full h-3 w-3 bg-green-400 mr-4"></span>
              <span>{scenario.name}</span>
            </h4>
            <h6 className="border border-green-300 bg-green-600 rounded-md text-xs px-1 w-16 text-center ">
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
