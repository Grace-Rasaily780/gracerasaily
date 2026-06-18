import { profile } from "./data";

const username = profile.github.split("/").pop() ?? "";

export type GithubStats = {
  publicRepos: number;
  followers: number;
  totalStars: number;
  totalForks: number;
  topLanguages: string[];
};

type GithubUser = {
  public_repos: number;
  followers: number;
};

type GithubRepo = {
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  fork: boolean;
};

export async function getGithubStats(): Promise<GithubStats | null> {
  try {
    const headers = { "User-Agent": "gracerasaily-portfolio" };

    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, {
        headers,
        next: { revalidate: 3600 },
      }),
      fetch(
        `https://api.github.com/users/${username}/repos?per_page=100&type=owner`,
        { headers, next: { revalidate: 3600 } },
      ),
    ]);

    if (!userRes.ok || !reposRes.ok) return null;

    const user: GithubUser = await userRes.json();
    const repos: GithubRepo[] = await reposRes.json();

    const owned = repos.filter((r) => !r.fork);
    const totalStars = owned.reduce((sum, r) => sum + r.stargazers_count, 0);
    const totalForks = owned.reduce((sum, r) => sum + r.forks_count, 0);

    const languageCounts = new Map<string, number>();
    for (const r of owned) {
      if (!r.language) continue;
      languageCounts.set(r.language, (languageCounts.get(r.language) ?? 0) + 1);
    }
    const topLanguages = [...languageCounts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([lang]) => lang);

    return {
      publicRepos: user.public_repos,
      followers: user.followers,
      totalStars,
      totalForks,
      topLanguages,
    };
  } catch {
    return null;
  }
}
