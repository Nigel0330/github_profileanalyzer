var languageColors = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  Python: "#3572A5",
  Rust: "#dea584",
  Go: "#00ADD8",
  Java: "#b07219",
  CSS: "#563d7c",
  HTML: "#e34c26",
  Ruby: "#701516",
  Swift: "#F05138",
  Kotlin: "#A97BFF",
  C: "#555555",
  Shell: "#89e051",
};

function RepoCard({ repo }) {
  var color = languageColors[repo.language] || "#8b949e";

  return (
    <div className="bg-gray-900 rounded-xl p-5 border border-gray-800 hover:border-purple-500 transition-colors">
      <div className="flex items-start justify-between gap-2">
        <a
          href={repo.html_url}
          target="_blank"
          rel="noreferrer"
          className="text-purple-400 font-semibold hover:underline truncate"
        >
          {repo.name}
        </a>
        {repo.fork && (
          <span className="text-xs text-gray-500 bg-gray-800 px-2 py-0.5 rounded-full flex-shrink-0">
            fork
          </span>
        )}
      </div>

      {repo.description && (
        <p className="text-gray-400 text-sm mt-2 leading-relaxed">
          {repo.description}
        </p>
      )}

      <div className="flex items-center gap-4 mt-4 text-sm text-gray-400">
        {repo.language && (
          <span className="flex items-center gap-1.5">
            <span
              className="w-3 h-3 rounded-full flex-shrink-0"
              style={{ backgroundColor: color }}
            />
            {repo.language}
          </span>
        )}
        <span>{"* " + repo.stargazers_count}</span>
        <span>{"fork " + repo.forks_count}</span>
      </div>
    </div>
  );
}

export default RepoCard;
