import { useParams, Link } from "react-router-dom";
import { useGithubUser } from "../hooks/useGithubUser";
import { useGithubRepos } from "../hooks/useGithubRepos";
import { useQuery } from "@tanstack/react-query";
import { fetchEvents } from "../services/github";
import ProfileCard from "../components/ProfileCard";
import RepoCard from "../components/RepoCard";
import SearchBar from "../components/SearchBar";
import LanguageChart from "../components/LanguageChart";
import StarsChart from "../components/StarsChart";
import ContributionHeatmap from "../components/ContributionHeatmap";
import DashboardSkeleton from "../components/DashboardSkeleton";
import { ThemeToggle } from "../components/ThemeContext";

function Dashboard() {
  const { username } = useParams();
  const { data: user, isLoading, isError } = useGithubUser(username);
  const { data: repos, isLoading: reposLoading } = useGithubRepos(username);
  const { data: events } = useQuery({
    queryKey: ["events", username],
    queryFn: function () {
      return fetchEvents(username);
    },
    enabled: !!username,
  });

  if (isLoading) {
    return <DashboardSkeleton />;
  }

  if (isError) {
    return (
      <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center gap-4">
        <div className="bg-gray-900 border border-red-800 rounded-xl p-8 text-center max-w-md">
          <p className="text-red-400 text-4xl mb-4">404</p>
          <p className="text-white font-bold text-lg mb-2">User not found</p>
          <p className="text-gray-400 text-sm mb-6">
            No GitHub account found for{" "}
            <span className="text-purple-400">@{username}</span>
          </p>
          <Link
            to="/"
            className="inline-block bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg transition-colors text-sm"
          >
            Try another username
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          <Link to="/" className="text-purple-400 hover:underline text-sm">
            Back to search
          </Link>
          <div className="flex items-center gap-3">
            <SearchBar defaultValue={username} />
            <ThemeToggle />
          </div>
        </div>

        <div className="space-y-6">
          <ProfileCard user={user} />

          {repos && repos.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <LanguageChart repos={repos} />
              <StarsChart repos={repos} />
            </div>
          )}

          {events && events.length > 0 && (
            <ContributionHeatmap events={events} />
          )}

          <div>
            <h2 className="text-xl font-bold text-white mb-4">
              Top Repositories
              <span className="text-gray-500 font-normal text-sm ml-2">
                sorted by stars
              </span>
            </h2>
            {reposLoading ? (
              <p className="text-gray-400 animate-pulse">Loading repos...</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {repos &&
                  repos.slice(0, 6).map(function (repo) {
                    return <RepoCard key={repo.id} repo={repo} />;
                  })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
