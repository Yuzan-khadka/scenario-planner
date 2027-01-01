import { deleteScenario } from '@/api/scenariosApi'
import type { Scenario } from '@/types/scenario';
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner';

export default function useDeleteScenario() {

      const queryClient = useQueryClient();
    
  return (
    useMutation({
        mutationFn: (id: string) => deleteScenario(id),

    // 1. Remove from UI immediately before the request finishes
    onMutate: async (deletedId: string) => {
      // Cancel outgoing refetches so they don't overwrite our optimistic update
      await queryClient.cancelQueries({ queryKey: ["scenarios"] });

      // Snapshot the current list in case we need to roll back
      const previousScenarios = queryClient.getQueryData<Scenario[]>([
        "scenarios",
      ]);

      // Optimistically remove the deleted scenario from the cache
      queryClient.setQueryData<Scenario[]>(["scenarios"], (old = []) =>
        old.filter((scenario) => scenario.id !== deletedId)
      );

      // Show toast immediately (or keep in onSuccess if you prefer waiting for server confirmation)
      toast.success("Scenario deleted successfully!");

      return { previousScenarios };
    },

    // 2. Roll back if the API request fails
    onError: (_err, _deletedId, context) => {
      if (context?.previousScenarios) {
        queryClient.setQueryData(["scenarios"], context.previousScenarios);
      }
      toast.error("Failed to delete scenario. Please try again.");
    },

    // 3. Sync with server truth after success or error
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["scenarios"] });
    },
  }))
}
