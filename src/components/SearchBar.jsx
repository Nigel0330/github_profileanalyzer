import { useState } from "react";
import { useNavigate } from "react-router-dom";

function SearchBar({ defaultValue = "" }) {
  const [username, setUsername] = useState(defaultValue);
  const navigate = useNavigate();

  function handleKeyDown(e) {
    if (e.key === "Enter" && username.trim()) {
      navigate(`/user/${username.trim()}`);
    }
  }

  return (
    <div className="w-full max-w-md relative">
      <input
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Enter a GitHub username..."
        className="w-full px-4 py-3 pl-10 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-purple-500 transition-colors"
      />
      <span className="absolute left-3 top-3.5 text-gray-400 text-sm">⌕</span>
    </div>
  );
}

export default SearchBar;
