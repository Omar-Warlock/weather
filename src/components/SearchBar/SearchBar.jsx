function SearchBar() {
  return (
    <input
      type="search"
      placeholder="Search for cities"
      className="w-full bg-slate-800 text-white placeholder:text-slate-400 text-xl py-3 px-5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
    />
  );
}

export default SearchBar;
