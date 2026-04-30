import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  function handleKeyDown(e) {
    if (e.key === "Enter" && username.trim()) {
      navigate("/user/" + username.trim());
    }
  }

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center">
      <style>{`
        @keyframes rgb-spin {
          0%   { background-position: 0% 50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .rgb-border {
          position: relative;
          border-radius: 12px;
          padding: 3px;
          background: linear-gradient(
            270deg,
            #ff0000, #ff7700, #ffff00,
            #00ff00, #0000ff, #8b00ff, #ff0000
          );
          background-size: 400% 400%;
          animation: rgb-spin 3s linear infinite;
        }
        .rgb-inner {
          background: #1f2937;
          border-radius: 10px;
          overflow: hidden;
        }
      `}</style>

      <h1 className="text-4xl font-bold text-white mb-2">GitHub Analyzer</h1>
      <p className="text-gray-400 mb-8">Search any GitHub profile</p>

      <div className="w-full max-w-md">
        <div className="rgb-border">
          <div className="rgb-inner">
            <div className="flex items-center px-4 py-3">
              <span className="text-gray-400 mr-3 text-lg">⌕</span>
              <input
                type="text"
                value={username}
                onChange={function (e) {
                  setUsername(e.target.value);
                }}
                onKeyDown={handleKeyDown}
                placeholder="Enter a GitHub username..."
                className="w-full bg-transparent text-white placeholder-gray-500 focus:outline-none text-base"
              />
            </div>
          </div>
        </div>
        <p className="text-gray-600 text-sm mt-3 text-center">
          Press Enter to search
        </p>
      </div>
    </div>
  );
}

export default Home;
