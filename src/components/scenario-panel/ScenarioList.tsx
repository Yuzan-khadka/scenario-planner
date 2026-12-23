import { scenariosData } from "@/data/scenarios";
import ScenarioCard from "./ScenarioCard";


export default function ScenarioList() {
  return (
    <ul className="list-none mt-4">
      {scenariosData.map((scenario) => (
        <ScenarioCard scenario = {scenario}/>
      ))}
    </ul>
  );
}
