import { useMemo } from 'react'
import { useFetchScenarios } from './useFetchScenarios';
import { useScenariosStore } from '@/store/useScenariosStore';

export default function useFilteredScenarios() {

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
    filteredScenarios
  )
}
