import type { Scenario } from "@/types/scenario";
import Modal from "./Modal";
import { useScenarioForm } from "@/hooks/scenarios/useScenarioForm";

interface ScenarioModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialData?: Scenario | null;
}

const INPUT_STYLES =
  "w-full rounded-xl border border-slate-700/80 bg-primary px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500";

export default function ScenarioModal({
  isOpen,
  onClose,
  initialData,
}: ScenarioModalProps) {
  const { formData, isEditMode, isPending, handleChange, handleSubmit } =
    useScenarioForm({ initialData, onSuccess: onClose });

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditMode ? "Edit Scenario" : "New Scenario"}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="scenario-name" className="mb-1.5 block text-sm font-medium text-slate-300">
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
            className={INPUT_STYLES}
          />
        </div>

        <div>
          <label htmlFor="scenario-description" className="mb-1.5 block text-sm font-medium text-slate-300">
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
            className={INPUT_STYLES}
          />
        </div>

        <div>
          <label htmlFor="scenario-status" className="mb-1.5 block text-sm font-medium text-slate-300">
            Status <span className="text-rose-400">*</span>
          </label>
          <select
            id="scenario-status"
            name="status"
            required
            value={formData.status}
            onChange={handleChange}
            className={`${INPUT_STYLES} [color-scheme:dark]`}
          >
            <option value="active">Active</option>
            <option value="draft">Draft</option>
            <option value="archived">Archived</option>
          </select>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="scenario-start-date" className="mb-1.5 block text-sm font-medium text-slate-300">
              Start Date <span className="text-xs font-normal text-slate-500">(Optional)</span>
            </label>
            <input
              id="scenario-start-date"
              name="startDate"
              type="date"
              value={formData.startDate}
              onChange={handleChange}
              className={`${INPUT_STYLES} [color-scheme:dark]`}
            />
          </div>

          <div>
            <label htmlFor="scenario-end-date" className="mb-1.5 block text-sm font-medium text-slate-300">
              End Date <span className="text-xs font-normal text-slate-500">(Optional)</span>
            </label>
            <input
              id="scenario-end-date"
              name="endDate"
              type="date"
              min={formData.startDate || undefined}
              value={formData.endDate}
              onChange={handleChange}
              className={`${INPUT_STYLES} [color-scheme:dark]`}
            />
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-3 border-t border-slate-800/80 pt-4">
          <button
            type="button"
            disabled={isPending}
            onClick={onClose}
            className="rounded-xl border border-slate-700 bg-transparent px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isPending}
            className="bg-btn-primary rounded-xl px-4 py-2 text-sm font-bold text-white transition duration-150 ease-in-out hover:cursor-pointer active:scale-95 active:shadow-inner disabled:opacity-50"
          >
            {isPending
              ? isEditMode ? "Saving..." : "Creating..."
              : isEditMode ? "Save Changes" : "Create Scenario"}
          </button>
        </div>
      </form>
    </Modal>
  );
}