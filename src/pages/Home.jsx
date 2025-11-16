import { useState } from "react";
import SearchBar from "../components/SearchBar/SearchBar";
import MainWeather from "../components/MainWeather/MainWeather";
import TodaysForecast from "../components/MainWeather/TodaysForecast";
import AirConditions from "../components/AirConditions/AirConditions";

function Home() {
  const [searchInputValue, setSearchInputValue] = useState("");
  return (
    <>
      <SearchBar />
      {/*     MainWeather Section   */}
      <MainWeather />
      <TodaysForecast />
      <AirConditions />
    </>
  );
}

export default Home;
