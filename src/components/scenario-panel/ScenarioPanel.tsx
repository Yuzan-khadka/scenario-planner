import SearchBar from "./SearchBar";
import SearchFilters from "./SearchFilters";

export default function ScenarioPanel() {
  return (
    <div className='w-1/3 h-screen px-3 border-5 border-gray-900'>
        {/* Scenario head */}
        <div className='flex justify-between mt-2 mb-4 items-center'>
            <h3 className='text-xl font-bold'>Scenarios (12)</h3>
            <button className='bg-btn-primary rounded-xl px-3 py-2 font-bold hover:cursor-pointer transition duration-150 ease-in-out active:scale-95 active:shadow-inner'>+ New Scenario</button>
        </div>
        {/* search bar */}
        <SearchBar/>

        {/* search filters */}
        <SearchFilters/>

        
    </div>
  )
}
