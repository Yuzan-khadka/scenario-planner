import useDeleteScenario from "@/hooks/scenarios/useDeleteScenario";
import type { Scenario } from "@/types/scenario";
import { COLOR_ACTIVE, COLOR_ARCHIVED, COLOR_DRAFT } from "@/utils/constants";
import { RiCalendarLine, RiMore2Line } from "@remixicon/react";
import { useState } from "react";
import ScenarioModal from "../modals/ScenarioModal";

export default function ScenarioCard({ scenario }: { scenario: Scenario }) {
  const [moreInfoModal, setMoreInfoModal] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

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

  const mutation = useDeleteScenario();

  const handleDelete = (id: string) => {
    // Prevents triggering card click/focus if the delete button is inside ScenarioCard
    if (id) {
      mutation.mutate(id);
    }
  };

  const handleUpdate = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevents triggering card selection if the card itself is clickable
    setIsOpen(true);
    setMoreInfoModal(false);
  };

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

        <div
          tabIndex={-1}
          onClick={(e) => e.stopPropagation()}
          onBlur={(e) => {
            // Only close if the newly focused element is NOT inside this menu wrapper
            if (!e.currentTarget.contains(e.relatedTarget as Node)) {
              setMoreInfoModal(false);
            }
          }}
          className="relative inline-block"
        >
          <button
            type="button"
            onClick={() => setMoreInfoModal((prev) => !prev)}
            className="p-1 rounded hover:bg-white/10 cursor-pointer"
          >
            <RiMore2Line size={20} />
          </button>
          {moreInfoModal && (
            <div className="bg-primary  py-1 rounded-md absolute right-0 mt-1 z-20 flex flex-col divide-y divide-gray-500/40 shadow-lg min-w-[110px]">
              <button
                onClick={handleUpdate}
                className=" px-5 py-2.5 hover:opacity-80 cursor-pointer"
              >
                Edit
              </button>
          
              <button
                onClick={() => handleDelete(scenario.id)}
                className="px-5 py-2.5 t text-red-400  hover:opacity-80 cursor-pointer"
              >
                Delete
              </button>
            </div>
          )}
        </div>

            {isOpen && (
                <ScenarioModal
                  isOpen={isOpen}
                  onClose={() => setIsOpen(false)}
                  initialData={scenario}
                />
              )}
      </div>
    </li>
  );
}
