import { updateScenario } from "@/api/scenariosApi";
import type { Scenario } from "@/types/scenario";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export default function useUpdateScenario() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      updatedScenario,
    }: {
      id: string;
      updatedScenario: Partial<Scenario>;
    }) => updateScenario(id, updatedScenario),
    onSuccess: () => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ["scenarios"] });
    },
  });
}
