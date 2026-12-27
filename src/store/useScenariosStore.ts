import { create } from "zustand";

interface ScenarioState {
  selectedCategory: string;
  searchQuery: string;
  actions: {
    setSelectedCategory: (category: string) => void;
    setSearchQuery: (category: string) => void;

  };
}

export const useScenariosStore = create<ScenarioState>((set) => {
  return {
    selectedCategory: "all",
    searchQuery: "",
    actions: {
      setSelectedCategory: (category) => set({ selectedCategory: category }),
      setSearchQuery: (query) => set({ searchQuery: query }),
    },
  };
});
