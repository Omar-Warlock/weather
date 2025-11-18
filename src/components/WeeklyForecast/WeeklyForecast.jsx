import { weeklyData } from "../../data/data";
import sunnny from "/public/sunny.png";
function WeeklyForecast() {
  return (
    <div
      div
      className="flex-1 flex flex-col gap-4   bg-slate-800 p-8 rounded-2xl"
    >
      <h2 className="uppercase font-semibold">7-day forecast</h2>

      <div className="flex flex-col  flex-1 justify-between gap-9 mt-4 xl:text-xl lg:text-md md:text-md">
        {weeklyData.map((item, index) => (
          <div
            key={index}
            className="flex items-center justify-between py-2 border-b border-slate-700 last:border-none"
          >
            <p>{item.day}</p>

            <div className="flex items-center justify-between    font-semibold text-white">
              <img
                src={sunnny}
                alt="sun image"
                className="h-22 w-22 xl:w-20 xl:h-20 block lg:w-15 lg:h-15"
              />
              <p>{item.status}</p>
            </div>

            <p className="text-sm">
              <span className="font-semibold text-slate-300">{item.max}°</span>/{" "}
              {item.min}°
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default WeeklyForecast;
