import type { Scenario } from "@/types/scenario";
import ScenarioCardContent from "./ScenarioCardContent";

export default function ScenarioCard({ scenario }: { scenario: Scenario }) {
  return (
    <li
      tabIndex={0}
      onClick={(e) => {
        e.currentTarget.focus();
      }}
      className="bg-secondary rounded-lg px-4 py-3 mb-1 mt-2 mx-1 focus:border-blue-500 focus:ring-2 focus:ring-blue-600"
    >
      <ScenarioCardContent scenario={scenario} />
    </li>
  );
}
