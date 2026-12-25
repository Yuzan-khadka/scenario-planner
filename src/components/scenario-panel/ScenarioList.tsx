import { Spinner } from "@/utils/Spinner";
import ScenarioCard from "./ScenarioCard";
import { useFetchScenarios } from "@/hooks/scenarios/useFetchScenarios";
import { useMemo } from "react";
import { useScenariosStore } from "@/store/useScenariosStore";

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
        <div className="text-red-500 text-center">Error loading data: {error.message}</div>
      )}

      {filteredScenarios?.length === 0 && !isError && !isLoading && (
        <div className="mb-4 text-blue-500 text-center">!! No scenarios found !!</div>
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
