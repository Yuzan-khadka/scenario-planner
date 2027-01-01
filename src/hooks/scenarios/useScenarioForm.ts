import { useState } from "react";
import { toast } from "sonner";
import useCreateScenario from "./useCreateScenario";
import useUpdateScenario from "./useUpdateScenario";
import type { Scenario, ScenarioStatus } from "@/types/scenario";

interface UseScenarioFormProps {
  initialData?: Scenario | null;
  onSuccess: () => void;
}

export function useScenarioForm({ initialData, onSuccess }: UseScenarioFormProps) {
  const isEditMode = Boolean(initialData);

  const [formData, setFormData] = useState({
    name: initialData?.name ?? "",
    description: initialData?.description ?? "",
    status: (initialData?.status.toLowerCase() as ScenarioStatus) ?? "active",
    startDate: initialData?.startDate ?? "",
    endDate: initialData?.endDate ?? "",
  });

  const createMutation = useCreateScenario();
  const updateMutation = useUpdateScenario();
  const isPending = createMutation.isPending || updateMutation.isPending;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.description.trim()) return;

    const now = new Date().toISOString();
    const payload = {
      ...formData,
      name: formData.name.trim(),
      description: formData.description.trim(),
      status: formData.status.toLowerCase() as ScenarioStatus,
      updatedAt: now,
    };

    if (isEditMode && initialData) {
      updateMutation.mutate(
        {
          id: initialData.id,
          updatedScenario: payload,
        },
        {
          onSuccess: () => {
            toast.success("Scenario updated successfully!");
            onSuccess();
          },
          onError: () => toast.error("Failed to update scenario."),
        }
      );
    } else {
      createMutation.mutate(
        { ...payload, id: crypto.randomUUID(), createdAt: now },
        {
          onSuccess: () => {
            toast.success("Scenario created successfully!");
            onSuccess();
          },
          onError: () => toast.error("Failed to create scenario."),
        }
      );
    }
  };

  return { formData, isEditMode, isPending, handleChange, handleSubmit };
}