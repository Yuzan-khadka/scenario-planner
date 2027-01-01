import React from "react";
import { RiMore2Line } from "@remixicon/react";
import { useState } from "react";
import ScenarioModal from "../modals/ScenarioModal";
import useDeleteScenario from "@/hooks/scenarios/useDeleteScenario";
import type { Scenario } from "@/types/scenario";

export default function ScenarioEditDeleteBtn({scenario}: {scenario : Scenario}) {
  const [moreInfoModal, setMoreInfoModal] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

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
    <>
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
    </>
  );
}
