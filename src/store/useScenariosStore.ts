import { create } from "zustand";

interface ScenarioState {
    selectedCategory: string,
    actions: {
        setSelectedCategory: (category: string) => void;
    }
}

export const useScenariosStore = create<ScenarioState>((set)=> {

    return(
        {selectedCategory: "all",
            actions: {
                setSelectedCategory: (category) => set({selectedCategory: category}),
            }
        }
    )


})