import type { CurrentPage } from "../types/parabloo";
import { topicDefinitions } from "../data/topicMetadata";

type RoutedPage = Exclude<CurrentPage, "post">;
type RouteLocationLike = { pathname: string; search?: string; hash?: string };

export interface PostRouteState {
  from?: string;
}

const pagePathMap: Record<RoutedPage, string> = {
  home: "/",
  feed: "/explore",
  search: "/search",
  saved: "/saved",
  profile: "/profile",
  dashboard: "/dashboard",
  activity: "/activity",
  preferences: "/preferences",
  create: "/create",
  onboarding: "/onboarding",
};

export function getPathForPage(page: RoutedPage): string {
  return pagePathMap[page];
}

export function getPostPath(id: number | string): string {
  return `/post/${id}`;
}

interface SearchPathOptions {
  q?: string;
  topic?: string;
  type?: string;
}

export function getSearchPath(options?: SearchPathOptions): string {
  const searchParams = new URLSearchParams();
  const query = options?.q?.trim() ?? "";
  const topic = options?.topic?.trim() ?? "";
  const type = options?.type?.trim() ?? "";

  if (query !== "") {
    searchParams.set("q", query);
  }

  if (topic !== "" && topic !== "All") {
    searchParams.set("topic", topic);
  }

  if (type !== "" && type !== "All") {
    searchParams.set("type", type);
  }

  const search = searchParams.toString();
  return search === "" ? "/search" : `/search?${search}`;
}

export function normalizeUsername(username: string): string {
  return username.replace(/^@/, "").toLowerCase();
}

export function getAuthorPath(username: string): string {
  return `/author/${encodeURIComponent(normalizeUsername(username))}`;
}

export function getTopicPath(topic: string): string {
  const topicMatch = topicDefinitions.find(
    (topicDefinition) =>
      topicDefinition.name.toLowerCase() === topic.toLowerCase() ||
      topicDefinition.slug === topic.toLowerCase()
  );

  const slug =
    topicMatch?.slug ??
    topic
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

  return `/topic/${slug}`;
}

export function getEditPostPath(id: number | string): string {
  return `/create?edit=${id}`;
}

export function getRouteFromLocation(location: RouteLocationLike): string {
  return `${location.pathname}${location.search ?? ""}${location.hash ?? ""}`;
}

export function getPostRouteState(from: string): PostRouteState {
  return { from };
}

export function getBackPath(state: unknown, fallback = "/explore"): string {
  if (
    state &&
    typeof state === "object" &&
    "from" in state &&
    typeof state.from === "string" &&
    !state.from.startsWith("/post/")
  ) {
    return state.from;
  }

  return fallback;
}

export function getBackLabel(path: string): string {
  if (path === "/") return "Back home";
  if (path.startsWith("/author/")) return "Back to author";
  if (path === "/dashboard") return "Back to dashboard";
  if (path === "/activity") return "Back to activity";
  if (path.startsWith("/search")) return "Back to search";
  if (path === "/saved") return "Back to saved";
  if (path === "/profile") return "Back to profile";
  if (path === "/preferences") return "Back to preferences";
  if (path === "/create") return "Back to create";
  if (path === "/onboarding") return "Back to onboarding";
  if (path.startsWith("/topic/")) return "Back to topic";
  return "Back to explore";
}
