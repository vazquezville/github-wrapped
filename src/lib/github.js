const token = import.meta.env.VITE_GITHUB_TOKEN;
const username = import.meta.env.VITE_GITHUB_USERNAME;

const headers = {
  Authorization: `Bearer ${token}`,
  Accept: "application/vnd.github.v3+json",
};

async function restGet(path) {
  const res = await fetch(`https://api.github.com${path}`, { headers });
  if (!res.ok) throw new Error(`GitHub API error: ${res.status} on ${path}`);
  return res.json();
}

async function graphql(query, variables = {}) {
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { ...headers, "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables }),
  });
  const data = await res.json();
  if (data.errors) throw new Error(data.errors[0].message);
  return data.data;
}

export async function fetchProfile() {
  return restGet(`/users/${username}`);
}

// Uses `viewer` (authenticated user) so private contributions are included
// when the token has the `repo` scope.
export async function fetchContributions(year) {
  const from = `${year}-01-01T00:00:00Z`;
  const to = `${year}-12-31T23:59:59Z`;

  const data = await graphql(
    `
      query ($from: DateTime!, $to: DateTime!) {
        viewer {
          contributionsCollection(from: $from, to: $to) {
            totalCommitContributions
            totalPullRequestContributions
            totalIssueContributions
            totalRepositoriesWithContributedCommits
            contributionCalendar {
              totalContributions
              weeks {
                contributionDays {
                  date
                  contributionCount
                  weekday
                }
              }
            }
            commitContributionsByRepository(maxRepositories: 10) {
              repository {
                nameWithOwner
                primaryLanguage {
                  name
                  color
                }
              }
              contributions {
                totalCount
              }
            }
          }
          pullRequests(first: 0, states: MERGED) {
            totalCount
          }
        }
      }
    `,
    { from, to },
  );

  return data.viewer;
}

// /user/repos is the authenticated-user endpoint and returns private repos too.
// /users/{username}/repos only returns public ones.
export async function fetchRepos(year) {
  const allRepos = [];
  let page = 1;

  while (true) {
    const batch = await restGet(
      `/user/repos?affiliation=owner&sort=pushed&per_page=100&page=${page}`,
    );
    if (!batch.length) break;
    allRepos.push(...batch);
    if (batch.length < 100) break;
    page++;
  }

  return allRepos.filter((r) => new Date(r.pushed_at).getFullYear() === year);
}

// GitHub includes private push events for the authenticated user in this endpoint,
// so peak-hour data already covers private repos.
export async function fetchHourActivity(year) {
  const hourCounts = new Array(24).fill(0);
  let page = 1;

  while (page <= 3) {
    const events = await restGet(
      `/users/${username}/events?per_page=100&page=${page}`,
    );
    if (!events.length) break;

    for (const e of events) {
      if (e.type !== "PushEvent") continue;
      const d = new Date(e.created_at);
      if (d.getFullYear() !== year) continue;
      hourCounts[d.getHours()]++;
    }

    if (events.length < 100) break;
    page++;
  }

  return hourCounts;
}

export async function fetchAllData(year = new Date().getFullYear()) {
  const [profile, contributions, repos, hourActivity] = await Promise.all([
    fetchProfile(),
    fetchContributions(year),
    fetchRepos(year),
    fetchHourActivity(year),
  ]);

  return { profile, contributions, repos, hourActivity, year };
}
