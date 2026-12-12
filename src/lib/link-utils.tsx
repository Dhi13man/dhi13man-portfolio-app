// Helper function to check if hostname matches a domain (including subdomains)
function matchesDomain(hostname: string, domain: string): boolean {
  return hostname === domain || hostname.endsWith(`.${domain}`);
}

// Detect link type from URL
export function getLinkType(
  url: string,
): "github" | "linkedin" | "youtube" | "npm" | "pubdev" | "archive" | "generic" {
  try {
    const parsedUrl = new URL(url);
    const hostname = parsedUrl.hostname.toLowerCase();

    if (matchesDomain(hostname, "github.com")) return "github";
    if (matchesDomain(hostname, "linkedin.com")) return "linkedin";
    if (matchesDomain(hostname, "youtube.com") || matchesDomain(hostname, "youtu.be"))
      return "youtube";
    if (matchesDomain(hostname, "npmjs.com") || matchesDomain(hostname, "npm.im"))
      return "npm";
    if (matchesDomain(hostname, "pub.dev")) return "pubdev";
    if (hostname === "web.archive.org") return "archive";
    return "generic";
  } catch {
    // If URL parsing fails, return generic
    return "generic";
  }
}

// Get display name for link type
export function getLinkLabel(
  type: "github" | "linkedin" | "youtube" | "npm" | "pubdev" | "archive" | "generic",
): string {
  const labels = {
    github: "GitHub",
    linkedin: "LinkedIn",
    youtube: "YouTube",
    npm: "npm",
    pubdev: "pub.dev",
    archive: "Archived source",
    generic: "Link",
  };
  return labels[type];
}
