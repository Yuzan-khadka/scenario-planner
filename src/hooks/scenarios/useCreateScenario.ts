import { createScenario } from "@/api/scenariosApi";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Scenario } from "@/types/scenario";


export default function useCreateScenario() {

  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (newScenario: Scenario) => createScenario<{scenario: Scenario}>(newScenario),
    onSuccess: () => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ["scenarios"] })
    },
  })
}
