const BASE_URL = "https://api.github.com";

const headers = {
  Accept: "application/vnd.github+json",
  ...(import.meta.env.VITE_GITHUB_TOKEN && {
    Authorization: `Bearer ${import.meta.env.VITE_GITHUB_TOKEN}`,
  }),
};

export async function fetchUser(username) {
  const res = await fetch(`${BASE_URL}/users/${username}`, { headers });
  if (res.status === 404) throw new Error("User not found");
  if (!res.ok) throw new Error("Failed to fetch user");
  return res.json();
}

export async function fetchRepos(username) {
  const res = await fetch(
    `${BASE_URL}/users/${username}/repos?sort=stars&per_page=20`,
    { headers },
  );
  if (!res.ok) throw new Error("Failed to fetch repos");
  return res.json();
}

export async function fetchEvents(username) {
  const res = await fetch(
    `${BASE_URL}/users/${username}/events/public?per_page=100`,
    { headers },
  );
  if (!res.ok) throw new Error("Failed to fetch events");
  return res.json();
}
