import { useState } from "react";
import SideBar from "./components/SideBar/SideBar";
import SearchBar from "./components/SearchBar/SearchBar";
import MainWeather from "./components/MainWeather/MainWeather";
import TodaysForecast from "./components/MainWeather/TodaysForecast";
import Home from "./pages/Home";

function App() {
  return (
    <div className="bg-[#0b131e] flex   p-4 text-white">
      <SideBar />
      <div className="flex-1 flex flex-col gap-4 px-8">
        <Home />
      </div>
    </div>
  );
}

export default App;
