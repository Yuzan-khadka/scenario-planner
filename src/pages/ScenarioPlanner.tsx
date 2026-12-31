import ScenarioPanel from "@/components/scenario-panel/ScenarioPanel.tsx";
import NavBar from "../components/app-header/NavBar.tsx";
import MapWorkspace from "@/components/map-workspace/MapWorkspace.tsx";
import UnitsPanel from "@/components/units-panel/UnitsPanel.tsx";

const ScenarioPlanner = () => {
  return (
    <div className="px-10 flex flex-col h-screen">
      {/* navbar */}
      <NavBar/>

      <div className="flex flex-1 min-h-0 gap-3 w-full ">
        <ScenarioPanel/>
        <MapWorkspace/>
        <UnitsPanel/>

      </div>

    </div>
  );
};

export default ScenarioPlanner;
