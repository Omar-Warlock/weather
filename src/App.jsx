import SideBar from "./components/SideBar/SideBar";
import SearchBar from "./components/SearchBar/SearchBar";
import MainWeather from "./components/MainWeather/MainWeather";
import TodaysForecast from "./components/MainWeather/TodaysForecast";
import Home from "./pages/Home";
import WeeklyForecast from "./components/WeeklyForecast/WeeklyForecast";

function App() {
  return (
    <div className="bg-[#0b131e] flex min-h-screen gap-6   p-4 text-white xl:flex-row lg:flex-row md:flex-col">
      <SideBar />
      <div className="flex-2 flex flex-col gap-4   xl:flex-3 lg:flex-2">
        <Home />
      </div>
      <div className="flex-1  ">
        <WeeklyForecast />
      </div>
    </div>
  );
}

export default App;
