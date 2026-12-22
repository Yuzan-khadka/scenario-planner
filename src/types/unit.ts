export type UnitStatus = "active" | "inactive";

export type UnitType = "reconnaissance" | "logistics" | "infantry" | "command";

export interface Unit {
  id: string;
  name: string;
  scenarioId: string;
  type: UnitType;
  status: UnitStatus;
  personnel: number;
  latitude: number;
  longitude: number;
  description: string;
  updatedAt: string;
}
