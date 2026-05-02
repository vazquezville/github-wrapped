export function processStats({
  profile,
  contributions,
  repos,
  hourActivity,
  year,
}) {
  const col = contributions.contributionsCollection;

  const days = col.contributionCalendar.weeks.flatMap(
    (w) => w.contributionDays,
  );
  const totalContributions = col.contributionCalendar.totalContributions;

  const busiestDay = days.reduce(
    (max, d) => (d.contributionCount > max.contributionCount ? d : max),
    days[0],
  );

  let currentStreak = 0;
  let longestStreak = 0;
  let streakStart = null;
  let bestStreakStart = null;
  let bestStreakEnd = null;

  for (const day of days) {
    if (day.contributionCount > 0) {
      if (currentStreak === 0) streakStart = day.date;
      currentStreak++;
      if (currentStreak > longestStreak) {
        longestStreak = currentStreak;
        bestStreakStart = streakStart;
        bestStreakEnd = day.date;
      }
    } else {
      currentStreak = 0;
    }
  }

  const langBytes = {};
  for (const repo of repos) {
    if (repo.language) {
      langBytes[repo.language] =
        (langBytes[repo.language] || 0) + (repo.size || 1);
    }
  }

  const totalLangBytes = Object.values(langBytes).reduce((a, b) => a + b, 0);
  const topLanguages = Object.entries(langBytes)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, bytes]) => ({
      name,
      percent: Math.round((bytes / totalLangBytes) * 100),
      color: langColors[name] || "#8b8b8b",
    }));

  const topRepos = repos
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, 3)
    .map((r) => ({
      name: r.name,
      stars: r.stargazers_count,
      forks: r.forks_count,
      language: r.language,
      description: r.description,
      url: r.html_url,
    }));

  const totalStars = repos.reduce((sum, r) => sum + r.stargazers_count, 0);

  const peakHour = hourActivity.indexOf(Math.max(...hourActivity));
  const peakHourLabel = formatHour(peakHour);
  const hourData = hourActivity.map((count, hour) => ({
    hour,
    count,
    label: formatHour(hour),
  }));

  const reposContributedTo = col.totalRepositoriesWithContributedCommits;

  return {
    year,
    profile: {
      login: profile.login,
      name: profile.name || profile.login,
      avatar: profile.avatar_url,
      bio: profile.bio,
      followers: profile.followers,
      following: profile.following,
      publicRepos: profile.public_repos,
    },
    contributions: {
      total: totalContributions,
      commits: col.totalCommitContributions,
      pullRequests: col.totalPullRequestContributions,
      issues: col.totalIssueContributions,
      mergedPRs: contributions.pullRequests?.totalCount || 0,
      reposContributedTo,
    },
    streak: {
      longest: longestStreak,
      start: bestStreakStart,
      end: bestStreakEnd,
    },
    busiestDay: {
      date: busiestDay.date,
      count: busiestDay.contributionCount,
      label: formatDate(busiestDay.date),
    },
    calendar: days,
    languages: topLanguages,
    repos: {
      top: topRepos,
      totalStars,
      totalActive: repos.length,
    },
    peakHour: {
      hour: peakHour,
      label: peakHourLabel,
      data: hourData,
    },
  };
}

function formatHour(h) {
  return `${String(h).padStart(2, "0")}:00`;
}

function formatDate(dateStr) {
  return new Date(dateStr + "T12:00:00").toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
  });
}

const langColors = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  Python: "#3572A5",
  Rust: "#dea584",
  Go: "#00ADD8",
  Java: "#b07219",
  "C++": "#f34b7d",
  C: "#555555",
  Ruby: "#701516",
  PHP: "#4F5D95",
  Swift: "#F05138",
  Kotlin: "#A97BFF",
  Dart: "#00B4AB",
  Vue: "#41b883",
  Svelte: "#ff3e00",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Shell: "#89e051",
  Nix: "#7e7eff",
  Scala: "#c22d40",
  Elixir: "#6e4a7e",
  Haskell: "#5e5086",
};
