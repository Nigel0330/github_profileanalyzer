import { useQuery } from "@tanstack/react-query";
import { fetchUser } from "../services/github";

export function useGithubUser(username) {
  return useQuery({
    queryKey: ["user", username],
    queryFn: () => fetchUser(username),
    enabled: !!username,
  });
}
