import { airConditions } from "../../data/data";
import AirConditionCard from "./AirConditionsCard";

function AirConditions() {
  return (
    <div className="bg-slate-800 py-8 px-6 rounded-2xl text-slate-400 font-semibold uppercase">
      <h2 className="mb-4 text-lg">Air Conditions</h2>

      <div className="grid grid-cols-2 grid-rows-2 gap-8">
        {airConditions.map((condition, index) => (
          <AirConditionCard
            key={index}
            icon={condition.icon}
            label={condition.label}
            value={condition.value}
          />
        ))}
      </div>
    </div>
  );
}

export default AirConditions;
