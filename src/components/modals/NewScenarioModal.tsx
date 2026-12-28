import type { ScenarioStatus } from "@/types/scenario";
import { useState } from "react";

interface NewScenarioModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function NewScenarioModal({ isOpen, onClose }: NewScenarioModalProps) {

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<ScenarioStatus>("draft");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  
  if (!isOpen) return null;

   return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
    >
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
        <form onSubmit={() => {}} className="mt-5 space-y-4">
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
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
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
              rows={3}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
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
              required
              value={status}
              onChange={(e) => setStatus(e.target.value as ScenarioStatus)}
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
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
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
                type="date"
                min={startDate || undefined}
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full rounded-xl border border-slate-700/80 bg-primary px-3.5 py-2.5 text-sm text-white transition [color-scheme:dark] focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="mt-6 flex justify-end gap-3 border-t border-slate-800/80 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-700 bg-transparent px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-btn-primary rounded-xl px-4 py-2 text-sm font-bold text-white transition duration-150 ease-in-out hover:cursor-pointer active:scale-95 active:shadow-inner"
            >
              Create Scenario
            </button>
          </div>
        </form>
      </div>
    </div>

  );
}
