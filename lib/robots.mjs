/**
 * Minimal robots.txt checker. A missing file (HTTP 404) is treated as allow.
 * Rules follow the longest matching Allow/Disallow path for the most specific
 * user-agent group that applies to our collector.
 */

function parseGroups(text) {
  const groups = [];
  let current = null;
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.replace(/#.*$/, "").trim();
    if (!line) continue;
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const field = line.slice(0, idx).trim().toLowerCase();
    const value = line.slice(idx + 1).trim();
    if (field === "user-agent") {
      if (!current || current.rulesStarted) {
        current = { agents: [], rules: [], rulesStarted: false };
        groups.push(current);
      }
      current.agents.push(value.toLowerCase());
    } else if (field === "allow" || field === "disallow") {
      if (!current) continue;
      current.rulesStarted = true;
      current.rules.push({ type: field, path: value });
    }
  }
  return groups;
}

function groupFor(groups, userAgent) {
  const ua = userAgent.toLowerCase();
  let specific = null;
  let star = null;
  for (const group of groups) {
    if (group.agents.includes("*")) star = group;
    for (const agent of group.agents) {
      if (agent !== "*" && ua.includes(agent)) specific = group;
    }
  }
  return specific ?? star;
}

function pathMatches(rulePath, urlPath) {
  if (!rulePath) return false;
  if (rulePath === "/") return true;
  return urlPath.startsWith(rulePath);
}

export function isPathAllowed(robotsTxt, userAgent, urlPath) {
  const groups = parseGroups(robotsTxt);
  const group = groupFor(groups, userAgent);
  if (!group) return true;
  let winner = null;
  for (const rule of group.rules) {
    if (!pathMatches(rule.path, urlPath)) continue;
    if (!winner || rule.path.length > winner.path.length) winner = rule;
    else if (rule.path.length === winner.path.length && rule.type === "allow") winner = rule;
  }
  if (!winner) return true;
  if (winner.type === "disallow" && winner.path === "") return true;
  return winner.type !== "disallow";
}
