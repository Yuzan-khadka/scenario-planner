import { useFetchScenarios } from "@/hooks/scenarios/useFetchScenarios";
import ScenarioList from "./ScenarioList";
import SearchBar from "./SearchBar";
import SearchFilters from "./SearchFilters";

export default function ScenarioPanel() {

    const {data: scenarios} = useFetchScenarios();
  return (
    <div className='w-1/3 h-screen px-2 py-3 bg-primary'>
        {/* Scenario head */}
        <div className='flex justify-between mt-2 mb-4 items-center'>
            <h3 className='text-xl font-bold'>Scenarios ({scenarios?.length ?? 0})</h3>
            <button className='bg-btn-primary rounded-xl px-3 py-2 font-bold hover:cursor-pointer transition duration-150 ease-in-out active:scale-95 active:shadow-inner'>+ New Scenario</button>
        </div>
        {/* search bar */}
        <SearchBar/>

        {/* search filters */}
        <SearchFilters/>

        {/* scenarios list */}
        <ScenarioList />

        
    </div>
  )
}
