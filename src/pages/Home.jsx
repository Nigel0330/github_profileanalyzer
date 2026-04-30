import SearchBar from "../components/SearchBar";

function Home() {
  return (
    <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold text-white mb-2">GitHub Analyzer</h1>
      <p className="text-gray-400 mb-8">Search any GitHub profile</p>
      <SearchBar />
    </div>
  );
}

export default Home;
