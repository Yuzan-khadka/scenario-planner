import ScenarioPanel from "@/components/scenario-panel/ScenarioPanel.tsx";
import NavBar from "../components/app-header/NavBar.tsx";
import MapWorkspace from "@/components/map-workspace/MapWorkspace.tsx";
import UnitsPanel from "@/components/units-panel/UnitsPanel.tsx";

const ScenarioPlanner = () => {
  return (
    <div className="px-10">
      {/* navbar */}
      <NavBar/>

      <div className="flex gap-3 w-full">
        <ScenarioPanel/>
        <MapWorkspace/>
        <UnitsPanel/>

      </div>

    </div>
  );
};

export default ScenarioPlanner;
