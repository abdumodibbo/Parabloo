import type { CurrentPage } from "../types/parabloo";

type RoutedPage = Exclude<CurrentPage, "post">;
type RouteLocationLike = { pathname: string; search?: string; hash?: string };

export interface PostRouteState {
  from?: string;
}

const pagePathMap: Record<RoutedPage, string> = {
  home: "/",
  feed: "/explore",
  saved: "/saved",
  profile: "/profile",
  create: "/create",
  onboarding: "/onboarding",
};

export function getPathForPage(page: RoutedPage): string {
  return pagePathMap[page];
}

export function getPostPath(id: number | string): string {
  return `/post/${id}`;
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
  if (path === "/saved") return "Back to saved";
  if (path === "/profile") return "Back to profile";
  if (path === "/create") return "Back to create";
  if (path === "/onboarding") return "Back to onboarding";
  return "Back to explore";
}
