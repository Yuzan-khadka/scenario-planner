import { useFetchScenarios } from "@/hooks/scenarios/useFetchScenarios";
import ScenarioList from "./ScenarioList";
import SearchBar from "./SearchBar";
import SearchFilters from "./SearchFilters";
import NewScenarioModal from "@/components/modals/NewScenarioModal"
import { useState } from "react";
import { useMemo } from "react";
import { useScenariosStore } from "@/store/useScenariosStore";
import ScenarioModal from "../modals/ScenarioModal";

export default function ScenarioPanel() {

    const [isOpen, setIsOpen] = useState(false);

    const toggleOpen = () => {
        setIsOpen(prev => !prev);
    }

    const {data: scenarios} = useFetchScenarios();


    // zustand state for category and search query
     const selectedCategory = useScenariosStore((state) => state.selectedCategory);
    
      const searchQuery = useScenariosStore((state) => state.searchQuery);
    
      //   filtering list based on search query and category
      const filteredScenarios = useMemo(() => {
        const normalizedQuery = searchQuery.trim().toLowerCase();
    
        return scenarios?.filter((scenario) => {
          const matchesCategory = selectedCategory === "all" || scenario.status === selectedCategory;
    
          const matchesSearch =
            normalizedQuery === "" || scenario.name.toLowerCase().includes(normalizedQuery);
    
          return matchesCategory && matchesSearch;
        });
      }, [scenarios, selectedCategory, searchQuery]);



  return (
    <div className='w-1/3 flex flex-col px-2 py-3 bg-primary overflow-hidden'>
        {/* Scenario head */}
        <div className='flex justify-between mt-2 mb-4 items-center'>
            <h3 className='text-xl font-bold'>Scenarios ({filteredScenarios?.length ?? 0})</h3>
            <button className='bg-btn-primary rounded-xl px-3 py-2 font-bold hover:cursor-pointer transition duration-150 ease-in-out active:scale-95 active:shadow-inner' 
            onClick={toggleOpen}
            >+ New Scenario</button>
        </div>

       {isOpen && <ScenarioModal  isOpen={isOpen} onClose={() => setIsOpen(false)}/>}
        {/* search bar */}
        <SearchBar/>

        {/* search filters */}
        <SearchFilters/>

        {/* scenarios list */}
        <ScenarioList filteredScenarios = {filteredScenarios} />

    </div>
  )
}
