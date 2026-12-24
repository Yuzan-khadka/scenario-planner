import type { Scenario } from "@/types/scenario";
import { API_BASE_URL } from "./client";

const delay = (ms = 1000) => new Promise((resolve) => setTimeout(resolve, ms));

// read all scenarios
export const getAllScenarios = async (): Promise<Scenario[]> => {
  await delay();

  const response = await fetch(`${API_BASE_URL}/scenarios`);

  if (!response.ok) throw new Error("Failed to fetch scenarios");

  return response.json();
};

// create new scenario

export const createScenario = async (
  newScenario: Scenario,
): Promise<Scenario> => {
  await delay();

  const response = await fetch(`${API_BASE_URL}/scenarios`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newScenario),
  });

  if (!response.ok) throw new Error("Failed to create scenario");

  return response.json();
};

// update a scenario
export const updateScenario = async (
  id: string,
  updatedScenario: Partial<Scenario>,
): Promise<Scenario> => {
  await delay();

  const response = await fetch(`${API_BASE_URL}/scenarios/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updatedScenario),
  });

  if (!response.ok) throw new Error("Failed to update scenario");

  return response.json();
};

// delete a scenario

export const deleteScenario = async (id: string) => {
  await delay();

  const response = await fetch(`${API_BASE_URL}/scenarios/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) throw new Error("Failed to delete scenario");
};
