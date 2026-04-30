import { useQuery } from "@tanstack/react-query";
import { fetchRepos } from "../services/github";

export function useGithubRepos(username) {
  return useQuery({
    queryKey: ["repos", username],
    queryFn: () => fetchRepos(username),
    enabled: !!username,
  });
}
