export type ScenarioStatus = "active" | "draft" | "archived";

export interface Scenario {
  id: string;
  name: string;
  description: string;
  status: ScenarioStatus;
  startDate: string;
  endDate: string;
  createdAt: string;
  updatedAt: string;
}
