import { execFileSync } from "node:child_process";

const token = () => {
  if (process.env.GITHUB_TOKEN) return process.env.GITHUB_TOKEN;
  try {
    return execFileSync("gh", ["auth", "token"], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch {
    return null;
  }
};

const repoFields = "name description stargazerCount url isFork primaryLanguage{name} repositoryTopics(first:10){nodes{topic{name}}}";

const query = `query($login:String!){user(login:$login){
  followers{totalCount}
  repositories(ownerAffiliations:OWNER,isFork:false,privacy:PUBLIC,first:100){
    totalCount
    nodes{stargazerCount languages(first:6,orderBy:{field:SIZE,direction:DESC}){edges{size node{name}}}}
  }
  pinnedItems(first:6,types:REPOSITORY){nodes{... on Repository{${repoFields}}}}
  recent:repositories(ownerAffiliations:OWNER,isFork:false,privacy:PUBLIC,first:6,orderBy:{field:PUSHED_AT,direction:DESC}){nodes{${repoFields}}}
  contributionsCollection{
    totalCommitContributions totalPullRequestContributions totalIssueContributions
    contributionCalendar{totalContributions weeks{contributionDays{date contributionCount contributionLevel}}}
  }
}}`;

const streaks = (days) => {
  let longest = 0;
  let run = 0;
  for (const d of days) {
    run = d.count > 0 ? run + 1 : 0;
    longest = Math.max(longest, run);
  }
  let current = 0;
  const trimmed = days.at(-1)?.count === 0 ? days.slice(0, -1) : days;
  for (let i = trimmed.length - 1; i >= 0 && trimmed[i].count > 0; i--) current++;
  return { current, longest };
};

const buildCalendar21 = (flatDays) => {
  const byDate = new Map(flatDays.map((d) => [d.date, d.count]));
  const todayStr = new Date().toISOString().slice(0, 10);
  const now = new Date();
  const todayUtc = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  // Sunday-first 3-week grid ending on the current week's Saturday
  const dow = todayUtc.getUTCDay(); // 0=Sun..6=Sat
  const endSat = new Date(todayUtc);
  endSat.setUTCDate(todayUtc.getUTCDate() + (6 - dow));
  const startSun = new Date(endSat);
  startSun.setUTCDate(endSat.getUTCDate() - 20);

  const weeks = [];
  for (let w = 0; w < 3; w++) {
    const row = [];
    for (let d = 0; d < 7; d++) {
      const dt = new Date(startSun);
      dt.setUTCDate(startSun.getUTCDate() + w * 7 + d);
      const iso = dt.toISOString().slice(0, 10);
      if (dt > todayUtc) {
        row.push(null);
      } else {
        row.push({
          date: iso,
          day: dt.getUTCDate(),
          c: byDate.get(iso) ?? 0,
          today: iso === todayStr,
        });
      }
    }
    weeks.push(row);
  }
  return weeks;
};

const fetchRestFallback = async (login) => {
  const headers = { "User-Agent": "pronibgr-profile-cards" };
  let repos = [];
  let followers = 0;
  let publicRepos = 3;
  try {
    const uRes = await fetch(`https://api.github.com/users/${login}`, { headers });
    if (uRes.ok) {
      const u = await uRes.json();
      followers = u.followers ?? 0;
      publicRepos = u.public_repos ?? 3;
    }
    const rRes = await fetch(`https://api.github.com/users/${login}/repos?per_page=100&sort=pushed`, { headers });
    if (rRes.ok) {
      const list = await rRes.json();
      if (Array.isArray(list)) repos = list.filter((r) => !r.fork);
    }
  } catch {
    // Offline fallback
  }

  const langCounts = new Map();
  for (const r of repos) {
    if (r.language) langCounts.set(r.language, (langCounts.get(r.language) ?? 0) + Math.max(1, r.size || 1));
  }
  const total = [...langCounts.values()].reduce((a, b) => a + b, 0);
  const languages =
    total > 0
      ? [...langCounts]
          .sort((a, b) => b[1] - a[1])
          .slice(0, 5)
          .map(([name, size]) => [name, size])
      : [
          ["C++", 45],
          ["Python", 30],
          ["Rust", 15],
          ["C#", 10],
        ];

  return {
    login,
    followers,
    repos: repos.length || publicRepos,
    stars: repos.reduce((a, r) => a + (r.stargazers_count ?? 0), 0),
    commits: 0,
    pulls: 0,
    issues: 0,
    contributions: 0,
    activeDays: 0,
    days21: buildCalendar21([]),
    languages,
    projects: repos
      .filter((r) => r.name.toLowerCase() !== login.toLowerCase())
      .slice(0, 6)
      .map((r) => ({
      name: r.name,
      description: r.description,
      stargazerCount: r.stargazers_count ?? 0,
      url: r.html_url,
      isFork: Boolean(r.fork),
      primaryLanguage: r.language ? { name: r.language } : null,
      topics: Array.isArray(r.topics) ? r.topics : [],
    })),
    current: 0,
    longest: 0,
  };
};

export const fetchProfile = async (login) => {
  const tk = token();
  if (!tk) return fetchRestFallback(login);

  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `bearer ${tk}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables: { login } }),
  });
  const json = await res.json();
  if (!res.ok || json.errors) throw new Error(JSON.stringify(json.errors ?? json));
  const u = json.data.user;

  const sizes = new Map();
  for (const r of u.repositories.nodes)
    for (const e of r.languages.edges) sizes.set(e.node.name, (sizes.get(e.node.name) ?? 0) + e.size);
  const languages = [...sizes].sort((a, b) => b[1] - a[1]).slice(0, 6);

  const cc = u.contributionsCollection;
  const days = cc.contributionCalendar.weeks
    .flatMap((w) => w.contributionDays)
    .map((d) => ({ date: d.date, count: d.contributionCount }));

  const projects = [...u.pinnedItems.nodes, ...u.recent.nodes]
    .filter((repo) => repo.name.toLowerCase() !== login.toLowerCase())
    .filter((repo, index, all) => all.findIndex((other) => other.name === repo.name) === index)
    .slice(0, 6);

  return {
    login,
    followers: u.followers.totalCount,
    repos: u.repositories.totalCount,
    stars: u.repositories.nodes.reduce((a, r) => a + r.stargazerCount, 0),
    commits: cc.totalCommitContributions,
    pulls: cc.totalPullRequestContributions,
    issues: cc.totalIssueContributions,
    contributions: cc.contributionCalendar.totalContributions,
    activeDays: days.filter((d) => d.count > 0).length,
    days21: buildCalendar21(days),
    languages,
    projects,
    ...streaks(days),
  };
};
