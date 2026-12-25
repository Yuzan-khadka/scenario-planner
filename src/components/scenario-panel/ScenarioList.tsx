import { Spinner } from "@/utils/Spinner";
import ScenarioCard from "./ScenarioCard";
import { scenariosData } from "@/data/scenarios";
import { useFetchScenarios } from "@/hooks/scenarios/useFetchScenarios";
import { useScenariosStore } from "@/store/useScenariosStore";
import { useMemo } from "react";

export default function ScenarioList() {
  const { data: scenarios, isLoading, isError, error } = useFetchScenarios();

  const selectedCategory = useScenariosStore((state) => state.selectedCategory);

  const filteredScenarios = useMemo(() => {
    if (selectedCategory === "all") return scenarios;
    return scenarios?.filter(
      (scenario) => scenario.status === selectedCategory,
    );
  }, [scenarios, selectedCategory]);
  return (
    <div className="mt-4">
      {isLoading && <div className="text-center"><Spinner /> </div>}
      {isError && (
        <div className="text-red-500">Error loading data: ${error.message}</div>
      )}

      {filteredScenarios?.length === 0 && !isError && !isLoading && (
        <div className="mb-4">No scenarios found.</div>
      )}

      {filteredScenarios && filteredScenarios.length > 0 && (
        <ul className="list-none">
          {filteredScenarios.map((scenario) => (
            <ScenarioCard scenario={scenario} />
          ))}
        </ul>
      )}
    </div>
  );
}
