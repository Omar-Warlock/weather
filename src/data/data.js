// sidebarData.js
export const sidebarLinks = [
  {
    icon: "cloud-outline",
    label: "Weather",
    path: "/",
  },
  {
    icon: "business-outline",
    label: "Cities",
    path: "/cities",
  },
  {
    icon: "map-outline",
    label: "Map",
    path: "/map",
  },
  {
    icon: "settings-outline",
    label: "Settings",
    path: "/settings",
  },
];

// ---
// to be ready to replace it with the real api
// ---

export const mainWeather = {
  city: "Cairo",
  temp: 31,
  rainChance: 0,
  icon: "/public/sunny.png",
};

export const todayForecast = [
  { time: "6AM", temp: 25, icon: "/public/sunny.png" },
  { time: "9AM", temp: 28, icon: "/public/sunny.png" },
  { time: "12PM", temp: 31, icon: "/public/sunny.png" },
  { time: "3PM", temp: 33, icon: "/public/sunny.png" },
  { time: "6PM", temp: 30, icon: "/public/sunny.png" },
  { time: "9PM", temp: 27, icon: "/public/sunny.png" },
];
export const airConditions = [
  { label: "Real Feel", value: "30°", icon: "thermometer-outline" },
  { label: "Wind", value: "10 km/h", icon: "cloud-outline" },
  { label: "UV Index", value: "5", icon: "sunny-outline" },
  { label: "Chance of Rain", value: "0%", icon: "rainy-outline" },
];

export const weeklyData = [
  { day: "Today", icon: "sunny-outline", status: "Sunny", max: 36, min: 22 },
  { day: "Tue", icon: "sunny-outline", status: "Sunny", max: 37, min: 21 },
  { day: "Wed", icon: "sunny-outline", status: "Sunny", max: 37, min: 21 },
  { day: "Thu", icon: "cloud-outline", status: "Cloudy", max: 37, min: 21 },
  { day: "Fri", icon: "cloud-outline", status: "Cloudy", max: 37, min: 21 },
  { day: "Sat", icon: "rainy-outline", status: "Rainy", max: 37, min: 21 },
  { day: "Sun", icon: "sunny-outline", status: "Sunny", max: 37, min: 21 },
];
