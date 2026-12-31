import { Spinner } from "@/utils/Spinner";
import ScenarioCard from "./ScenarioCard";
import { useFetchScenarios } from "@/hooks/scenarios/useFetchScenarios";
import type { Scenario } from "@/types/scenario";


export default function ScenarioList({filteredScenarios}: {filteredScenarios: Scenario[] | undefined }) {
  const {isLoading, isError, error } = useFetchScenarios();

  return (
    <div className="mt-4 overflow-auto no-scrollbar">
      {isLoading && (
        <div className="text-center">
          <Spinner />{" "}
        </div>
      )}
      {isError && (
        <div className="text-red-500 text-center">
          Error loading data: {error.message}
        </div>
      )}

      {filteredScenarios?.length === 0 && !isError && !isLoading && (
        <div className="mb-4 text-blue-500 text-center">
          !! No scenarios found !!
        </div>
      )}

      {filteredScenarios && filteredScenarios.length > 0 && (
        <ul className=" list-none">
          {filteredScenarios.map((scenario) => (
            <ScenarioCard key={scenario.id} scenario={scenario} />
          ))}
        </ul>
      )}
    </div>
  );
}
