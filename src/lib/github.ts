// GitHub アカウント設定。
// TODO: 颯さんのアカウント取得後に書き換え
export const githubUsername = "hayatedonn"; // placeholder

export type Repo = {
  name: string;
  description: string | null;
  url: string;
  stars: number;
  language: string | null;
  pushedAt: string;
};

export async function fetchPinnedRepos(
  username: string,
  limit = 4,
): Promise<Repo[]> {
  try {
    const res = await fetch(
      `https://api.github.com/users/${username}/repos?sort=pushed&per_page=12`,
      { headers: { Accept: "application/vnd.github+json" } },
    );
    if (!res.ok) throw new Error(`GitHub API ${res.status}`);
    const data = (await res.json()) as Array<{
      name: string;
      description: string | null;
      html_url: string;
      stargazers_count: number;
      language: string | null;
      pushed_at: string;
      fork: boolean;
      archived: boolean;
    }>;

    return data
      .filter((r) => !r.fork && !r.archived)
      .slice(0, limit)
      .map((r) => ({
        name: r.name,
        description: r.description,
        url: r.html_url,
        stars: r.stargazers_count,
        language: r.language,
        pushedAt: r.pushed_at,
      }));
  } catch {
    return [];
  }
}
