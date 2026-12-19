import type { APIRoute } from "astro";
import { brandedItems } from "../../../../packages/app_data/branded_items";
import { coreStack } from "../../../../packages/app_data/core_stack";
import { profile } from "../../../../packages/app_data/profile";
import { projects } from "../../../../packages/app_data/projects";

/** Deprecated case study — omit from the LLM index (matches sitemap noindex). */
const EXCLUDED_READ_MORE = new Set(["/progress-tracker-old"]);

/**
 * Short summary for the blockquote (first sentence of profile.line).
 * e.g. "Web apps and AI"
 */
function summaryFromLine(line: string): string {
  return line.split(".")[0]?.trim() || line;
}

/**
 * Focus areas for the bio line, derived from "Big fan of …" in profile.line.
 * Adds an Oxford comma before the final "and" to match the prior llms.txt tone.
 */
function focusAreasFromLine(line: string): string {
  const match = /Big fan of\s+(.+?)\.?$/i.exec(line.trim());
  if (!match?.[1]) return line.replace(/\.$/, "").trim();
  return match[1].trim().replace(/\s+and\s+([^,]+)$/, ", and $1");
}

function projectLink(
  project: (typeof projects)[number],
  origin: string,
): string | null {
  if (project.readMore) return `${origin}${project.readMore}`;
  if (project.projectUrl) return project.projectUrl;
  if (project.githubUrl) return project.githubUrl;
  return null;
}

function projectLine(
  project: (typeof projects)[number],
  origin: string,
): string {
  const url = projectLink(project, origin);
  if (url) {
    return `- [${project.name}](${url}): ${project.description}`;
  }
  return `- **${project.name}**: ${project.description}`;
}

/** Build-time static llms.txt so crawlers get a fast plain-text response. */
export const prerender = true;

export const GET: APIRoute = ({ site }) => {
  const origin = (site?.toString() ?? "https://janharkonen.fi").replace(
    /\/$/,
    "",
  );

  const homeLocation = profile.location.replace(/\s*🇫🇮\s*$/, "").trim();
  const coreStackNames = coreStack
    .map((key) => brandedItems[key].displayName)
    .join(", ");
  const summary = summaryFromLine(profile.line);
  const focusAreas = focusAreasFromLine(profile.line);
  const cvUrl = profile.cv.startsWith("http")
    ? profile.cv
    : `${origin}${profile.cv.startsWith("/") ? "" : "/"}${profile.cv}`;

  const activeProjects = projects.filter(
    (project) =>
      !project.readMore || !EXCLUDED_READ_MORE.has(project.readMore),
  );

  const body = `# ${profile.name}

> ${profile.role} in ${homeLocation}. ${summary}. Core stack: ${coreStackNames}.

Personal portfolio at ${origin}. Focus areas include ${focusAreas}.

## Contact

- Email: [${profile.email}](mailto:${profile.email})
- GitHub: [${profile.github}](${profile.github})
- LinkedIn: [${profile.linkedin}](${profile.linkedin})
- Google Scholar: [${profile.scholar}](${profile.scholar})
- CV: [${cvUrl}](${cvUrl})

## Projects

${activeProjects.map((project) => projectLine(project, origin)).join("\n")}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      // Matches HOUR_CACHE in server.mjs so SSR (if prerender is off) keeps the TTL.
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
};
