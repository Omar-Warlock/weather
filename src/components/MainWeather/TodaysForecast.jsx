import { todayForecast } from "../../data/data";

function TodaysForecast() {
  return (
    <div className="bg-slate-800 py-8 px-6 rounded-2xl text-slate-400 font-semibold uppercase">
      <h2>Today's Forecast</h2>

      <div className="flex flex-row justify-evenly">
        {todayForecast.map((hour, index) => (
          <div
            key={index}
            className="mt-6 flex-1 flex flex-col items-center gap-4 justify-center border-r border-slate-700 last:border-r-0 px-4"
          >
            <p>{Number.parseInt(hour.time) + ":00" + "PM"}</p>
            <img
              src={hour.icon}
              alt="weather icon"
              className="xl:w-22 xl:h-22 lg:w-15 lg:h-15"
            />
            <p className="text-white text-3xl">{hour.temp}°</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TodaysForecast;
