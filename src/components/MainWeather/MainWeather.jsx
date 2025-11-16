import { mainWeather } from "../../data/data"; // استورد بياناتك

function MainWeather() {
  return (
    <div className="flex flex-row justify-between items-center w-full my-8 mx-5">
      <div className="flex flex-col items-center gap-12">
        <div className="text-center">
          <h1 className="font-bold text-6xl">{mainWeather.city}</h1>
          <p className="text-slate-400 text-lg">
            Chance of rain: {mainWeather.rainChance}%
          </p>
        </div>

        <p className="font-bold text-6xl">{mainWeather.temp}°</p>
      </div>

      <img src={mainWeather.icon} alt="weather icon" className="w-60 h-60" />
    </div>
  );
}

export default MainWeather;
