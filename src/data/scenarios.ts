import type { Scenario } from "@/types/scenario";

export const scenariosData: Scenario[] = [
     {
    id: "s1",
    name: "Northern Shield",
    description: "Infrastructure protection exercise",
    status: "active",
    startDate: "2026-12-01",
    endDate: "2026-12-30",
    createdAt: "2026-11-20T10:00:00Z",
    updatedAt: "2026-12-15T12:00:00Z",
  },
  {
    id: "s2",
    name: "Operation Aurora",
    description: "Joint planning exercise",
    status: "active",
    startDate: "2026-12-05",
    endDate: "2027-01-05",
    createdAt: "2026-11-25T10:00:00Z",
    updatedAt: "2026-12-14T12:00:00Z",
  },
  {
    id: "s3",
    name: "Baltic Resolve",
    description: "Logistics coordination exercise",
    status: "draft",
    startDate: "2027-01-01",
    endDate: "2027-01-30",
    createdAt: "2026-12-01T10:00:00Z",
    updatedAt: "2026-12-10T12:00:00Z",
  },
];
