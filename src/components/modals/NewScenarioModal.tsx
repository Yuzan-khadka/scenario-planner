import useCreateScenario from "@/hooks/scenarios/useCreateScenario";
import type { ScenarioStatus } from "@/types/scenario";
import { useState } from "react";
import { toast } from "sonner";

interface NewScenarioModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function NewScenarioModal({
  isOpen,
  onClose,
}: NewScenarioModalProps) {
  
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    status: "draft" as ScenarioStatus,
    startDate: "",
    endDate: "",
  });

  // Single handler for all inputs, textareas, and selects
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const mutation = useCreateScenario();

  const currentDateTime =  new Date().toISOString();

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();
    console.log("printed");

    if (!formData.name.trim() || !formData.description.trim()) return ;
    
      mutation.mutate(
        {
            ...formData,
            id: crypto.randomUUID(),
            name: formData.name.trim(),
            description: formData.description.trim(),
            status: formData.status.toLowerCase() as ScenarioStatus,
            createdAt: currentDateTime,
            updatedAt: currentDateTime,
        },
        {
          onSuccess: () => {
            // Optionally, you can show a success message or perform other actions here
            toast.success("Comment posted successfully!");
            onClose();
          },

          onError: () => {
            toast.error("Failed to post comment. Please try again.");
          },
        },
      );
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-2xl border border-slate-800 bg-secondary p-6 text-slate-100 shadow-2xl shadow-black/60"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
          <h2 className="text-lg font-bold tracking-tight text-white">
            New Scenario
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-800 hover:text-white"
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {/* Scenario Name (Required) */}
          <div>
            <label
              htmlFor="scenario-name"
              className="mb-1.5 block text-sm font-medium text-slate-300"
            >
              Scenario Name <span className="text-rose-400">*</span>
            </label>
            <input
              id="scenario-name"
              name="name"
              type="text"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g., Q4 Growth Forecast"
              className="w-full rounded-xl border border-slate-700/80 bg-primary px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          {/* Description (Required) */}
          <div>
            <label
              htmlFor="scenario-description"
              className="mb-1.5 block text-sm font-medium text-slate-300"
            >
              Description <span className="text-rose-400">*</span>
            </label>
            <textarea
              id="scenario-description"
              name="description"
              rows={3}
              required
              value={formData.description}
              onChange={handleChange}
              placeholder="Briefly describe this scenario..."
              className="w-full rounded-xl border border-slate-700/80 bg-primary px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          {/* Status Dropdown (Required) */}
          <div>
            <label
              htmlFor="scenario-status"
              className="mb-1.5 block text-sm font-medium text-slate-300"
            >
              Status <span className="text-rose-400">*</span>
            </label>
            <select
              id="scenario-status"
              name="status"
              required
              value={formData.status}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-700/80 bg-primary px-3.5 py-2.5 text-sm text-white transition [color-scheme:dark] focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="Active">Active</option>
              <option value="Draft">Draft</option>
              <option value="Archived">Archived</option>
            </select>
          </div>

          {/* Start Date & End Date (Optional, Side-by-Side) */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="scenario-start-date"
                className="mb-1.5 block text-sm font-medium text-slate-300"
              >
                Start Date{" "}
                <span className="text-xs font-normal text-slate-500">
                  (Optional)
                </span>
              </label>
              <input
                id="scenario-start-date"
                name="startDate"
                type="date"
                value={formData.startDate}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-700/80 bg-primary px-3.5 py-2.5 text-sm text-white transition [color-scheme:dark] focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div>
              <label
                htmlFor="scenario-end-date"
                className="mb-1.5 block text-sm font-medium text-slate-300"
              >
                End Date{" "}
                <span className="text-xs font-normal text-slate-500">
                  (Optional)
                </span>
              </label>
              <input
                id="scenario-end-date"
                name="endDate"
                type="date"
                min={formData.startDate || undefined}
                value={formData.endDate}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-700/80 bg-primary px-3.5 py-2.5 text-sm text-white transition [color-scheme:dark] focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="mt-6 flex justify-end gap-3 border-t border-slate-800/80 pt-4">
            <button
              type="button"
              disabled={mutation.isPending}
              onClick={onClose}
              className="rounded-xl border border-slate-700 bg-transparent px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={mutation.isPending}
              className="bg-btn-primary rounded-xl px-4 py-2 text-sm font-bold text-white transition duration-150 ease-in-out hover:cursor-pointer active:scale-95 active:shadow-inner"
            >
              {mutation.isPending ? "Creating..." : "Create Scenario"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
